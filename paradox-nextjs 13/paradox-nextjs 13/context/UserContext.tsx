import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface UserProfile {
  // Personal
  name: string;
  age: string;
  gender: string;
  mobile: string;
  email: string;
  dob: string;
  aadhaar: string;
  pan: string;
  occ: string;
  addr: string;
  pin: string;
  state: string;
  // Property
  pType: string;
  pBldg: string;
  pUnit: string;
  pAddr: string;
  pLoc: string;
  pPin: string;
  pDist: string;
  pState: string;
  pArea: string;
  // Meta
  signedUp: boolean;
}

const EMPTY: UserProfile = {
  name: '', age: '', gender: 'Male', mobile: '', email: '',
  dob: '', aadhaar: '', pan: '', occ: '', addr: '', pin: '', state: 'Maharashtra',
  pType: 'Retail shop', pBldg: '', pUnit: '', pAddr: '', pLoc: '',
  pPin: '', pDist: '', pState: 'Maharashtra', pArea: '500–1000 sq ft',
  signedUp: false,
};

const LS_KEY = 'pdx_user_profile';

function loadProfile(): UserProfile {
  if (typeof window === 'undefined') return EMPTY;
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return { ...EMPTY, ...JSON.parse(raw) };
  } catch {}
  return EMPTY;
}

interface UserCtx {
  user: UserProfile;
  saveUser: (u: UserProfile) => void;
  updateUser: (partial: Partial<UserProfile>) => void;
}

const UserContext = createContext<UserCtx>({
  user: EMPTY,
  saveUser: () => {},
  updateUser: () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile>(EMPTY);

  useEffect(() => {
    setUser(loadProfile());
  }, []);

  const saveUser = (u: UserProfile) => {
    setUser(u);
    localStorage.setItem(LS_KEY, JSON.stringify(u));
  };

  const updateUser = (partial: Partial<UserProfile>) => {
    setUser(prev => {
      const next = { ...prev, ...partial };
      localStorage.setItem(LS_KEY, JSON.stringify(next));
      return next;
    });
  };

  return (
    <UserContext.Provider value={{ user, saveUser, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
