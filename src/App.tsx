import React from 'react';
import { Bot } from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  facebookProvider,
  twitterProvider,
  handleFirestoreError,
  isAdminUser,
  OperationType,
  testFirestoreConnection,
} from './firebase';
import {
  INITIAL_AGREEMENTS,
  INITIAL_FLEET,
  INITIAL_LEASING_OFFERS,
  INITIAL_LICENSES,
  INITIAL_OFFERS,
  INITIAL_VENUES,
  resolveEntityHostUrl,
} from './data/seedData';
import type {
  AnalysisRecord,
  FleetEntity,
  GalleryItem,
  LeasingOffer,
  LicenseRecord,
  Offer,
  PageRoute,
  PartnerAgreement,
  SyncLog,
  VenueProject,
} from './types';
import { MtcHeader, MtcFooter } from './components/HeaderFooter';
import { HomeView } from './components/HomeView';
import { MarketplaceView } from './components/MarketplaceView';
import { LeasingView } from './components/LeasingView';
import { DilloView, MmtMkExpressView, MtcWorkView } from './components/SubPagesView';
import { PortfolioView } from './components/PortfolioView';
import { GalleryView, InfoView } from './components/GalleryInfoViews';
import { AdminPortalView } from './components/AdminPortalView';
import { MtcAiDrawer } from './components/MtcAiDrawer';
import { LoginGateView } from './components/LoginGateView';
import { LoginPage } from './pages/LoginPage';
import { EntityDetailView } from './components/EntityDetailView';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'marketplace',
  'leasing',
  'portfolio',
  'work',
  'mmt',
  'dillo',
  'galeria',
  'info',
  'entity',
  'admin',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '').trim() as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [route, setRoute] = React.useState<PageRoute>(getInitialRoute);
  const [activeEntityId, setActiveEntityId] = React.useState<string>('MMT');
  const [user, setUser] = React.useState<User | null>(null);
  const [authReady, setAuthReady] = React.useState(false);
  const [showAdvancedLogin, setShowAdvancedLogin] = React.useState(false);
  const [enteredAsGuest, setEnteredAsGuest] = React.useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem('mtc_guest') === '1';
    } catch {
      return false;
    }
  });

  const [fleet, setFleet] = React.useState<FleetEntity[]>(INITIAL_FLEET);
  const [offers, setOffers] = React.useState<Offer[]>(INITIAL_OFFERS);
  const [leasingOffers, setLeasingOffers] = React.useState<LeasingOffer[]>(INITIAL_LEASING_OFFERS);
  const [agreements, setAgreements] = React.useState<PartnerAgreement[]>(INITIAL_AGREEMENTS);
  const [licenses, setLicenses] = React.useState<LicenseRecord[]>(INITIAL_LICENSES);
  const [venues, setVenues] = React.useState<VenueProject[]>(INITIAL_VENUES);
  const [galleryItems, setGalleryItems] = React.useState<GalleryItem[]>([]);
  const [analyses, setAnalyses] = React.useState<AnalysisRecord[]>([]);
  const [syncLogs, setSyncLogs] = React.useState<SyncLog[]>([]);
  const [dbSeeded, setDbSeeded] = React.useState(false);

  const [busyMsg, setBusyMsg] = React.useState<string | null>(null);
  const [aiOpen, setAiOpen] = React.useState(false);
  const [aiEntityId, setAiEntityId] = React.useState<string>('MTC-OS');
  const [aiTopic, setAiTopic] = React.useState<string>('Analiza rozwiązania MTC OS');
  const [githubStatus, setGithubStatus] = React.useState({
    configured: false,
    owner: 'mtcorpo',
    repo: 'MicroTechCorpo',
    branch: 'main',
  });

  const admin = isAdminUser(user?.email, user?.emailVerified);

  const navigate = React.useCallback((next: PageRoute) => {
    setRoute(next);
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  React.useEffect(() => {
    const onHashChange = () => setRoute(getInitialRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  React.useEffect(() => {
    testFirestoreConnection();
    fetch('/api/health')
      .then((r) => r.json())
      .then((data) => {
        if (data?.githubTarget) {
          setGithubStatus({
            configured: Boolean(data.githubConfigured),
            owner: data.githubTarget.owner || 'mtcorpo',
            repo: data.githubTarget.repo || 'MicroTechCorpo',
            branch: data.githubTarget.branch || 'main',
          });
        }
      })
      .catch(() => {
        // Static GitHub Pages hosting gracefully stays in export mode.
      });

    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const refreshData = React.useCallback(async (currentUser: User | null, currentIsAdmin: boolean) => {
    try {
      const fleetSnap = await getDocs(query(collection(db, 'fleet'), limit(50)));
      if (!fleetSnap.empty) {
        setDbSeeded(true);
        const byId = new Map<string, FleetEntity>();
        fleetSnap.docs.forEach((d) => {
          const data = d.data() as Record<string, unknown>;
          const id = String(data.id || d.id);
          if (id === 'MTC-LOG' || id === 'DEV-REG') return;
          const rawUrl = String(data.url || '');
          const cleanUrl = rawUrl.includes('github.com/') ? '' : rawUrl;
          byId.set(id, {
            id,
            name: String(data.name || ''),
            tag: String(data.tag || ''),
            hostType: String(data.hostType || ''),
            repo: String(data.repo || ''),
            url: resolveEntityHostUrl(id, cleanUrl),
            compliance: String(data.compliance || ''),
            desc: String(data.desc || ''),
            sector: String(data.sector || ''),
            status: (data.status as FleetEntity['status']) || 'active',
          });
        });
        const merged = INITIAL_FLEET.map((seedItem) => {
          const existing = byId.get(seedItem.id);
          if (!existing) return seedItem;
          return {
            ...existing,
            url: resolveEntityHostUrl(seedItem.id, existing.url),
          };
        });
        setFleet(merged);
      }

      const licSnap = await getDocs(query(collection(db, 'licenses'), limit(50)));
      if (!licSnap.empty) {
        setLicenses(
          licSnap.docs.map((d) => {
            const data = d.data() as Record<string, unknown>;
            return {
              id: String(data.id || d.id),
              code: String(data.code || ''),
              entityId: String(data.entityId || 'MMT'),
              title: String(data.title || ''),
              tier: String(data.tier || ''),
              marketRule: String(data.marketRule || ''),
              termsText: String(data.termsText || ''),
              monthlyFee: String(data.monthlyFee || ''),
              githubPath: String(data.githubPath || ''),
              syncStatus: (data.syncStatus as LicenseRecord['syncStatus']) || 'synced',
              version: String(data.version || 'v1.0'),
            };
          }),
        );
      }

      const offersQ = currentIsAdmin
        ? query(collection(db, 'offers'), limit(50))
        : query(collection(db, 'offers'), where('status', '==', 'published'), limit(50));
      const offersSnap = await getDocs(offersQ);
      if (!offersSnap.empty) {
        setOffers(
          offersSnap.docs.map((d) => {
            const data = d.data() as Record<string, unknown>;
            return {
              id: String(data.id || d.id),
              entityId: String(data.entityId || 'MTC-OS'),
              sector: String(data.sector || ''),
              title: String(data.title || ''),
              summary: String(data.summary || ''),
              priceLabel: String(data.priceLabel || ''),
              marketScope: String(data.marketScope || ''),
              status: (data.status as Offer['status']) || 'published',
              featured: Boolean(data.featured),
            };
          }),
        );
      }

      const leasingQ = currentIsAdmin
        ? query(collection(db, 'leasingOffers'), limit(50))
        : query(collection(db, 'leasingOffers'), where('status', '==', 'approved'), limit(50));
      const leasingSnap = await getDocs(leasingQ);
      if (!leasingSnap.empty) {
        setLeasingOffers(
          leasingSnap.docs.map((d) => {
            const data = d.data() as Record<string, unknown>;
            return {
              id: String(data.id || d.id),
              entityId: String(data.entityId || 'GHOST'),
              category: (data.category as LeasingOffer['category']) || 'ghost_luxury',
              manufacturer: String(data.manufacturer || ''),
              title: String(data.title || ''),
              specs: String(data.specs || ''),
              priceValue: String(data.priceValue || ''),
              monthlyRate: String(data.monthlyRate || ''),
              status: (data.status as LeasingOffer['status']) || 'approved',
            };
          }),
        );
      }

      if (currentUser && currentUser.emailVerified) {
        const agrQ = currentIsAdmin
          ? query(collection(db, 'partnerAgreements'), limit(50))
          : query(collection(db, 'partnerAgreements'), where('authorId', '==', currentUser.uid), limit(50));
        const agrSnap = await getDocs(agrQ);
        if (!agrSnap.empty) {
          setAgreements(
            agrSnap.docs.map((d) => {
              const data = d.data() as Record<string, unknown>;
              return {
                id: String(data.id || d.id),
                entityId: String(data.entityId || 'MTC-OS'),
                agreementType: (data.agreementType as PartnerAgreement['agreementType']) || 'przedumowa',
                companyName: String(data.companyName || ''),
                subject: String(data.subject || ''),
                amountLabel: String(data.amountLabel || ''),
                notes: String(data.notes || ''),
                status: (data.status as PartnerAgreement['status']) || 'pending',
              };
            }),
          );
        }
      }

      const venuesQ = currentIsAdmin
        ? query(collection(db, 'venueProjects'), limit(50))
        : query(collection(db, 'venueProjects'), where('status', 'in', ['approved', 'deployed']), limit(50));
      const venuesSnap = await getDocs(venuesQ);
      if (!venuesSnap.empty) {
        setVenues(
          venuesSnap.docs.map((d) => {
            const data = d.data() as Record<string, unknown>;
            return {
              id: String(data.id || d.id),
              entityId: String(data.entityId || 'MMT'),
              title: String(data.title || ''),
              city: String(data.city || ''),
              country: String(data.country || ''),
              areaSqm: Number(data.areaSqm || 0),
              budgetEur: Number(data.budgetEur || 0),
              floorplanRef: String(data.floorplanRef || ''),
              notes: String(data.notes || ''),
              status: (data.status as VenueProject['status']) || 'approved',
              authorId: String(data.authorId || ''),
            };
          }),
        );
      }

      const gallerySnap = await getDocs(query(collection(db, 'galleryItems'), limit(50)));
      setGalleryItems(
        gallerySnap.docs.map((d) => {
          const data = d.data() as Record<string, unknown>;
          return {
            id: String(data.id || d.id),
            entityId: String(data.entityId || 'MMT'),
            category: (data.category as GalleryItem['category']) || 'lokal',
            title: String(data.title || ''),
            caption: String(data.caption || ''),
            imageUrl: String(data.imageUrl || ''),
            authorId: String(data.authorId || ''),
          };
        }),
      );

      if (currentUser && currentUser.emailVerified) {
        const anQ = currentIsAdmin
          ? query(collection(db, 'analyses'), limit(30))
          : query(collection(db, 'analyses'), where('authorId', '==', currentUser.uid), limit(30));
        const anSnap = await getDocs(anQ);
        setAnalyses(
          anSnap.docs.map((d) => {
            const data = d.data() as Record<string, unknown>;
            return {
              id: String(data.id || d.id),
              entityId: String(data.entityId || 'MTC-OS'),
              topic: String(data.topic || ''),
              prompt: String(data.prompt || ''),
              resultSummary: String(data.resultSummary || ''),
              complianceNote: String(data.complianceNote || ''),
              recommendation: String(data.recommendation || ''),
            };
          }),
        );
      }

      if (currentIsAdmin) {
        const logsSnap = await getDocs(query(collection(db, 'syncLogs'), limit(30)));
        setSyncLogs(
          logsSnap.docs.map((d) => {
            const data = d.data() as Record<string, unknown>;
            return {
              id: String(data.id || d.id),
              targetType: (data.targetType as SyncLog['targetType']) || 'license',
              targetId: String(data.targetId || ''),
              repo: String(data.repo || ''),
              commitMessage: String(data.commitMessage || ''),
              branch: String(data.branch || 'main'),
              status: (data.status as SyncLog['status']) || 'exported',
            };
          }),
        );
      }
    } catch {
      // Unseeded database gracefully displays bundled showcase records
    }
  }, []);

  React.useEffect(() => {
    if (!authReady) return;
    refreshData(user, admin);
  }, [authReady, user, admin, refreshData]);

  const showNotice = (msg: string) => {
    setBusyMsg(msg);
    window.setTimeout(() => setBusyMsg((prev) => (prev === msg ? null : prev)), 5000);
  };

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      setEnteredAsGuest(false);
      try {
        window.sessionStorage.removeItem('mtc_guest');
      } catch {
        // ignore storage errors
      }
      showNotice('Zalogowano pomyślnie przez Google.');
    } catch (err) {
      showNotice(err instanceof Error ? `Błąd logowania: ${err.message}` : 'Logowanie przerwane.');
    }
  };

  const handleEmailLogin = async (identifier: string, password: string) => {
    const email = identifier.trim();
    if (!email || !email.includes('@')) {
      throw new Error('Logowanie wymaga pełnego adresu e-mail.');
    }
    await signInWithEmailAndPassword(auth, email, password);
    setEnteredAsGuest(false);
    try {
      window.sessionStorage.removeItem('mtc_guest');
    } catch {
      // ignore storage errors
    }
  };

  const handleSocialLogin = async (provider: string) => {
    if (provider === 'Google') {
      await signInWithPopup(auth, googleProvider);
    } else if (provider === 'Facebook') {
      await signInWithPopup(auth, facebookProvider);
    } else if (provider === 'X') {
      await signInWithPopup(auth, twitterProvider);
    } else {
      throw new Error(`Logowanie przez ${provider} nie jest skonfigurowane w MTC.`);
    }
    setEnteredAsGuest(false);
    try {
      window.sessionStorage.removeItem('mtc_guest');
    } catch {
      // ignore storage errors
    }
  };

  const handleEnterGuest = () => {
    setEnteredAsGuest(true);
    try {
      window.sessionStorage.setItem('mtc_guest', '1');
    } catch {
      // ignore storage errors
    }
    navigate('home');
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setEnteredAsGuest(false);
    try {
      window.sessionStorage.removeItem('mtc_guest');
    } catch {
      // ignore storage errors
    }
    showNotice('Wylogowano.');
  };

  const handleReturnToLogin = async () => {
    if (user) {
      await signOut(auth);
    }
    setEnteredAsGuest(false);
    try {
      window.sessionStorage.removeItem('mtc_guest');
    } catch {
      // ignore storage errors
    }
  };

  const handleExportFile = (filename: string, content: string, mime = 'application/json') => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showNotice(`Wyeksportowano plik: ${filename}`);
  };

  const handleExportFleet = () => {
    handleExportFile(
      'mtc-fleet.json',
      JSON.stringify({ domain: 'microtechcorpo.pl', fleet }, null, 2),
    );
  };

  const handleSeedDatabase = async () => {
    if (!user || !admin) return;
    try {
      const batch = writeBatch(db);
      INITIAL_FLEET.forEach((f) => {
        batch.set(doc(db, 'fleet', f.id), { ...f, updatedAt: serverTimestamp(), updatedBy: user.uid });
      });
      INITIAL_LICENSES.forEach((l) => {
        batch.set(doc(db, 'licenses', l.id), { ...l, updatedAt: serverTimestamp(), updatedBy: user.uid });
      });
      INITIAL_OFFERS.forEach((o) => {
        batch.set(doc(db, 'offers', o.id), { ...o, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), authorId: user.uid });
      });
      INITIAL_LEASING_OFFERS.forEach((l) => {
        batch.set(doc(db, 'leasingOffers', l.id), { ...l, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), authorId: user.uid });
      });
      INITIAL_AGREEMENTS.forEach((a) => {
        batch.set(doc(db, 'partnerAgreements', a.id), { ...a, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), authorId: user.uid });
      });
      INITIAL_VENUES.forEach((v) => {
        batch.set(doc(db, 'venueProjects', v.id), { ...v, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), authorId: user.uid });
      });
      await batch.commit();
      setDbSeeded(true);
      showNotice('Zainicjalizowano kompletną bazę MTC OS w Firestore.');
      await refreshData(user, admin);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
    }
  };

  const handlePushGithubFile = async (
    filePath: string,
    content: string,
    commitMessage: string,
    targetType: SyncLog['targetType'],
    targetId: string,
  ) => {
    try {
      const resp = await fetch('/api/github/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          owner: githubStatus.owner,
          repo: githubStatus.repo,
          branch: githubStatus.branch,
          filePath,
          content,
          commitMessage,
        }),
      });
      const data = await resp.json();
      const status: SyncLog['status'] = data.synced ? 'pushed' : 'exported';

      if (user && admin) {
        const logId = `log-${Date.now()}`;
        try {
          await setDoc(doc(db, 'syncLogs', logId), {
            id: logId,
            targetType,
            targetId: targetId.slice(0, 64),
            repo: `${githubStatus.owner}/${githubStatus.repo}`,
            commitMessage: commitMessage.slice(0, 240),
            branch: githubStatus.branch,
            status,
            authorId: user.uid,
            createdAt: serverTimestamp(),
          });
          setSyncLogs((prev) => [
            {
              id: logId,
              targetType,
              targetId,
              repo: `${githubStatus.owner}/${githubStatus.repo}`,
              commitMessage,
              branch: githubStatus.branch,
              status,
            },
            ...prev,
          ]);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `syncLogs/${logId}`);
        }
      }

      if (data.synced) {
        showNotice(`Wypchnięto na GitHub: ${filePath} (${String(data.commitSha || '').slice(0, 7)})`);
      } else {
        handleExportFile(filePath.split('/').pop() || 'mtc-export.json', content);
        showNotice(data.message || `Zapisano lokalny plik eksportu: ${filePath}`);
      }
    } catch {
      handleExportFile(filePath.split('/').pop() || 'mtc-export.json', content);
      showNotice(`Pobrano lokalny plik ${filePath}.`);
    }
  };

  const handleUpdateFleet = async (entity: FleetEntity) => {
    setFleet((prev) => prev.map((f) => (f.id === entity.id ? entity : f)));
    if (user && admin) {
      try {
        await setDoc(doc(db, 'fleet', entity.id), {
          ...entity,
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
        });
        showNotice(`Zaktualizowano podmiot ${entity.id} w Firestore.`);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `fleet/${entity.id}`);
      }
    }
  };

  const handleSaveOffer = async (offer: Omit<Offer, 'createdAt' | 'updatedAt' | 'authorId'>) => {
    setOffers((prev) => {
      const exists = prev.some((x) => x.id === offer.id);
      return exists ? prev.map((x) => (x.id === offer.id ? offer : x)) : [offer, ...prev];
    });
    if (user && admin) {
      try {
        await setDoc(doc(db, 'offers', offer.id), {
          ...offer,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          authorId: user.uid,
        });
        showNotice(`Opublikowano ofertę w Marketplace: ${offer.title}`);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `offers/${offer.id}`);
      }
    }
  };

  const handleDeleteOffer = async (id: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== id));
    if (user && admin) {
      try {
        await deleteDoc(doc(db, 'offers', id));
        showNotice('Usunięto ofertę z Marketplace.');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `offers/${id}`);
      }
    }
  };

  const handleSubmitLeasingOffer = async (
    data: Omit<LeasingOffer, 'id' | 'status' | 'authorId' | 'createdAt' | 'updatedAt'>,
  ) => {
    if (!user) return;
    const id = `ls-${Date.now()}`;
    const nextItem: LeasingOffer = {
      ...data,
      id,
      status: admin ? 'approved' : 'pending',
      authorId: user.uid,
    };
    setLeasingOffers((prev) => [nextItem, ...prev]);
    try {
      await setDoc(doc(db, 'leasingOffers', id), {
        id,
        entityId: data.entityId,
        category: data.category,
        manufacturer: data.manufacturer.slice(0, 120),
        title: data.title.slice(0, 160),
        specs: data.specs.slice(0, 600),
        priceValue: data.priceValue.slice(0, 80),
        monthlyRate: data.monthlyRate.slice(0, 80),
        status: nextItem.status,
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showNotice(`Zapisano ofertę leasingu: ${data.title}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `leasingOffers/${id}`);
    }
  };

  const handleUpdateLeasingStatus = async (offer: LeasingOffer, status: LeasingOffer['status']) => {
    setLeasingOffers((prev) => prev.map((x) => (x.id === offer.id ? { ...x, status } : x)));
    if (user && admin) {
      try {
        await updateDoc(doc(db, 'leasingOffers', offer.id), {
          status,
          updatedAt: serverTimestamp(),
        });
        showNotice(`Zmieniono status oferty leasingowej na ${status}.`);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `leasingOffers/${offer.id}`);
      }
    }
  };

  const handleSubmitAgreement = async (
    data: Omit<PartnerAgreement, 'id' | 'status' | 'authorId' | 'createdAt' | 'updatedAt'>,
  ) => {
    if (!user) return;
    const id = `agr-${Date.now()}`;
    const nextItem: PartnerAgreement = {
      ...data,
      id,
      status: 'pending',
      authorId: user.uid,
    };
    setAgreements((prev) => [nextItem, ...prev]);
    try {
      await setDoc(doc(db, 'partnerAgreements', id), {
        id,
        entityId: data.entityId,
        agreementType: data.agreementType,
        companyName: data.companyName.slice(0, 140),
        subject: data.subject.slice(0, 200),
        amountLabel: data.amountLabel.slice(0, 80),
        notes: data.notes.slice(0, 2000),
        status: 'pending',
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showNotice(`Zapisano wniosek w MTC OS: ${data.subject}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `partnerAgreements/${id}`);
    }
  };

  const handleUpdateAgreementStatus = async (
    agr: PartnerAgreement,
    status: PartnerAgreement['status'],
  ) => {
    setAgreements((prev) => prev.map((x) => (x.id === agr.id ? { ...x, status } : x)));
    if (user && admin) {
      try {
        await updateDoc(doc(db, 'partnerAgreements', agr.id), {
          status,
          updatedAt: serverTimestamp(),
        });
        showNotice(`Zmieniono status umowy na ${status}.`);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `partnerAgreements/${agr.id}`);
      }
    }
  };

  const handleSaveLicense = async (lic: LicenseRecord, pushToGitHub: boolean) => {
    const nextSync: LicenseRecord['syncStatus'] = pushToGitHub ? 'pending' : 'local_only';
    const nextLic = { ...lic, syncStatus: nextSync };
    setLicenses((prev) => prev.map((x) => (x.id === lic.id ? nextLic : x)));

    if (user && admin) {
      try {
        await setDoc(doc(db, 'licenses', lic.id), {
          ...nextLic,
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
        });
        showNotice(`Zapisano licencję ${lic.code} w MTC OS.`);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `licenses/${lic.id}`);
      }
    }

    if (pushToGitHub) {
      await handlePushGithubFile(
        lic.githubPath,
        JSON.stringify(nextLic, null, 2),
        `chore(license): update ${lic.code} ${lic.version}`,
        'license',
        lic.id,
      );
    }
  };

  const handleSubmitVenue = async (
    venue: Omit<VenueProject, 'id' | 'createdAt' | 'updatedAt' | 'authorId' | 'status'>,
  ) => {
    if (!user) return;
    const id = `vp-${Date.now()}`;
    const newItem: VenueProject = {
      ...venue,
      id,
      status: admin ? 'approved' : 'pending',
      authorId: user.uid,
    };
    setVenues((prev) => [newItem, ...prev]);

    try {
      await setDoc(doc(db, 'venueProjects', id), {
        id,
        ...venue,
        status: newItem.status,
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showNotice(`Przesłano projekt lokalu: ${venue.title}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `venueProjects/${id}`);
    }
  };

  const handleUpdateVenueStatus = async (venue: VenueProject, status: VenueProject['status']) => {
    setVenues((prev) => prev.map((v) => (v.id === venue.id ? { ...v, status } : v)));
    if (user && admin) {
      try {
        await updateDoc(doc(db, 'venueProjects', venue.id), {
          status,
          updatedAt: serverTimestamp(),
        });
        showNotice(`Zmieniono status projektu „${venue.title}” na ${status}.`);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `venueProjects/${venue.id}`);
      }
    }
  };

  const handleSaveGalleryItem = async (
    item: Omit<GalleryItem, 'id' | 'authorId' | 'createdAt' | 'updatedAt'>,
  ) => {
    if (!user || !admin) return;
    const id = `gal-${Date.now()}`;
    const nextItem: GalleryItem = {
      ...item,
      id,
      authorId: user.uid,
    };
    setGalleryItems((prev) => [nextItem, ...prev]);
    try {
      await setDoc(doc(db, 'galleryItems', id), {
        id,
        entityId: item.entityId,
        category: item.category,
        title: item.title.slice(0, 140),
        caption: item.caption.slice(0, 500),
        imageUrl: item.imageUrl,
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showNotice(`Dodano zdjęcie do galerii podmiotu ${item.entityId}.`);
    } catch (err) {
      setGalleryItems((prev) => prev.filter((x) => x.id !== id));
      handleFirestoreError(err, OperationType.CREATE, `galleryItems/${id}`);
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!user || !admin) return;
    const backup = galleryItems;
    setGalleryItems((prev) => prev.filter((g) => g.id !== id));
    try {
      await deleteDoc(doc(db, 'galleryItems', id));
      showNotice('Usunięto zdjęcie z galerii.');
    } catch (err) {
      setGalleryItems(backup);
      handleFirestoreError(err, OperationType.DELETE, `galleryItems/${id}`);
    }
  };

  const handleSaveAnalysis = async (
    record: Omit<AnalysisRecord, 'id' | 'createdAt' | 'authorId'>,
  ) => {
    if (!user || !user.emailVerified) return;
    const id = `an-${Date.now()}`;
    setAnalyses((prev) => [{ ...record, id, authorId: user.uid }, ...prev]);
    try {
      await setDoc(doc(db, 'analyses', id), {
        id,
        ...record,
        authorId: user.uid,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `analyses/${id}`);
    }
  };

  const openAi = (entityId = 'MTC-OS', topic = 'Analiza rozwiązania MTC OS') => {
    setAiEntityId(entityId);
    setAiTopic(topic);
    setAiOpen(true);
  };

  const openEntityPage = (id: string) => {
    setActiveEntityId(id);
    navigate('entity');
  };

  if (!authReady) {
    return (
      <div className="min-h-screen mtc-canvas-bg flex items-center justify-center text-sm font-medium text-[#08442C]">
        Ładowanie ekosystemu MicroTechCorpo...
      </div>
    );
  }

  if (!user && !enteredAsGuest) {
    if (showAdvancedLogin) {
      return (
        <LoginGateView
          fleet={fleet}
          onSignInGoogle={handleSignIn}
          onEnterGuest={handleEnterGuest}
          busyMsg={busyMsg}
          onBackToLoginPage={() => setShowAdvancedLogin(false)}
        />
      );
    }
    return (
      <LoginPage
        onLogin={handleEmailLogin}
        onGuest={handleEnterGuest}
        onSocialLogin={handleSocialLogin}
        onAdvancedLogin={() => setShowAdvancedLogin(true)}
      />
    );
  }

  const activeEntity = fleet.find((f) => f.id === activeEntityId) || fleet[0];

  return (
    <div className="min-h-screen flex flex-col mtc-canvas-bg">
      <MtcHeader
        route={route}
        onNavigate={navigate}
        userEmail={user?.email}
        onReturnToLogin={handleReturnToLogin}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeView
            fleet={fleet}
            activeEntityId={activeEntityId}
            onSelectEntity={setActiveEntityId}
            onOpenEntityPage={openEntityPage}
            onNavigate={navigate}
            onOpenAi={openAi}
            isSignedIn={Boolean(user?.emailVerified)}
            onSignIn={handleSignIn}
            onSubmitAgreement={handleSubmitAgreement}
          />
        )}
        {route === 'entity' && activeEntity && (
          <EntityDetailView
            entity={activeEntity}
            fleet={fleet}
            offers={offers}
            galleryItems={galleryItems}
            isAdmin={admin}
            onSelectEntity={setActiveEntityId}
            onNavigate={navigate}
            onOpenAi={openAi}
          />
        )}
        {route === 'marketplace' && (
          <MarketplaceView
            offers={offers}
            onNavigate={navigate}
            onSelectEntity={setActiveEntityId}
            onOpenAi={openAi}
          />
        )}
        {route === 'leasing' && (
          <LeasingView
            fleet={fleet}
            leasingOffers={leasingOffers}
            isSignedIn={Boolean(user?.emailVerified)}
            onSignIn={handleSignIn}
            onSubmitLeasingOffer={handleSubmitLeasingOffer}
            onOpenAi={openAi}
            onNavigate={navigate}
          />
        )}
        {route === 'portfolio' && (
          <PortfolioView
            fleet={fleet}
            activeId={activeEntityId}
            onSelectEntity={setActiveEntityId}
            onOpenEntityPage={openEntityPage}
            onNavigate={navigate}
            onOpenAi={openAi}
            onExportFleet={handleExportFleet}
          />
        )}
        {route === 'work' && (
          <MtcWorkView offers={offers} onNavigate={navigate} onOpenAi={openAi} />
        )}
        {route === 'mmt' && (
          <MmtMkExpressView licenses={licenses} onNavigate={navigate} onOpenAi={openAi} />
        )}
        {route === 'dillo' && <DilloView onNavigate={navigate} onOpenAi={openAi} />}
        {route === 'galeria' && (
          <GalleryView
            fleet={fleet}
            galleryItems={galleryItems}
            venues={venues}
            onNavigate={navigate}
            onOpenEntityPage={openEntityPage}
          />
        )}
        {route === 'info' && <InfoView onNavigate={navigate} />}
        {route === 'admin' && (
          <AdminPortalView
            user={user}
            isAdmin={admin}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            fleet={fleet}
            offers={offers}
            leasingOffers={leasingOffers}
            agreements={agreements}
            licenses={licenses}
            venues={venues}
            galleryItems={galleryItems}
            analyses={analyses}
            syncLogs={syncLogs}
            dbSeeded={dbSeeded}
            githubStatus={githubStatus}
            onSeedDatabase={handleSeedDatabase}
            onSaveGalleryItem={handleSaveGalleryItem}
            onDeleteGalleryItem={handleDeleteGalleryItem}
            onUpdateFleet={handleUpdateFleet}
            onSaveOffer={handleSaveOffer}
            onDeleteOffer={handleDeleteOffer}
            onSaveLeasingOffer={handleSubmitLeasingOffer}
            onUpdateLeasingStatus={handleUpdateLeasingStatus}
            onUpdateAgreementStatus={handleUpdateAgreementStatus}
            onSaveLicense={handleSaveLicense}
            onSubmitVenue={handleSubmitVenue}
            onUpdateVenueStatus={handleUpdateVenueStatus}
            onExportFleet={handleExportFleet}
            onExportFile={handleExportFile}
            onPushGithubFile={handlePushGithubFile}
            onOpenAi={openAi}
            busyMsg={busyMsg}
          />
        )}
      </main>

      <MtcFooter onNavigate={navigate} />

      <button
        onClick={() => openAi(activeEntityId, 'Analiza MTC OS')}
        className="fixed bottom-5 right-5 z-40 px-4 py-2.5 rounded-xl bg-white hover:bg-[#EDF2EE] border border-[#C8A246] shadow-lg text-[#08442C] text-xs font-bold inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5"
        aria-label="Otwórz analizator AI Live MTC OS"
      >
        <Bot className="w-4 h-4 text-[#08442C]" />
        <span>AI Live</span>
      </button>

      <MtcAiDrawer
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        fleet={fleet}
        initialEntityId={aiEntityId}
        initialTopic={aiTopic}
        isSignedIn={Boolean(user?.emailVerified)}
        onSaveAnalysis={handleSaveAnalysis}
      />
    </div>
  );
}
