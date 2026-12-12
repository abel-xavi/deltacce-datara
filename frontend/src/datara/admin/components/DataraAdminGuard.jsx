import React, { useCallback, useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { RefreshCw, ShieldAlert } from 'lucide-react';
import { signOutDataraAdmin, verifyCurrentDataraAdmin } from '../../../services/dataraAuth';
import LoadingState from '../../components/LoadingState';

/**
 * Auth route guard for /datara/admin/*.
 * Verifies the live Supabase session and active datara_admins row on the database.
 */
export default function DataraAdminGuard({ children }) {
  const location = useLocation();
  const [state, setState] = useState({
    loading: true,
    isAuthorized: false,
    role: null,
    adminProfile: null,
    error: null,
  });

  const runVerification = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    const result = await verifyCurrentDataraAdmin();
    if (!result.isAuthorized) {
      // Transient backend/network outage should offer retry without clearing session
      if (result.error?.category === 'network' || result.error?.category === 'configuration') {
        setState({
          loading: false,
          isAuthorized: false,
          role: null,
          adminProfile: null,
          error: result.error,
        });
        return;
      }

      // Sign out unauthorized/inactive Supabase Auth sessions cleanly before login redirect
      await Promise.resolve(signOutDataraAdmin()).catch(() => null);
      setState({
        loading: false,
        isAuthorized: false,
        role: null,
        adminProfile: null,
        error: result.error || null,
      });
      return;
    }

    setState({
      loading: false,
      isAuthorized: true,
      role: result.role,
      adminProfile: result.adminProfile,
      error: null,
    });
  }, []);

  useEffect(() => {
    runVerification();
  }, [runVerification]);

  if (state.loading) {
    return (
      <div className="datara-root min-h-screen flex items-center justify-center bg-[#F6F3FA] px-4">
        <div className="w-full max-w-md">
          <LoadingState message="Verifying DATARA administrator access..." />
        </div>
      </div>
    );
  }

  if (state.error?.category === 'network' || state.error?.category === 'configuration') {
    return (
      <div className="datara-root min-h-screen flex items-center justify-center bg-[#F6F3FA] px-4">
        <div
          role="alert"
          className="w-full max-w-md rounded-lg border-2 border-[#14091E] bg-white p-6 shadow-[6px_6px_0_#14091E]"
        >
          <div className="mb-3 flex items-center gap-2 text-[#C41264]">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            <h1 className="datara-heading text-lg font-extrabold text-[#14091E]">
              Verification Unavailable
            </h1>
          </div>
          <p className="text-sm text-[#574864]">
            {state.error?.message || 'Unable to verify administrator session right now.'}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={runVerification}
              className="inline-flex min-h-[44px] items-center gap-2 rounded border-2 border-[#14091E] bg-[#F5E11B] px-4 py-2 text-sm font-bold text-[#14091E] shadow-[3px_3px_0_#14091E]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Retry Check
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!state.isAuthorized) {
    return (
      <Navigate
        to="/datara/admin/login"
        replace
        state={{
          from: `${location.pathname}${location.search}`,
          authError: state.error?.message || 'Administrator sign-in is required.',
        }}
      />
    );
  }

  return children({
    role: state.role,
    adminProfile: state.adminProfile,
    refreshAdmin: runVerification,
  });
}
