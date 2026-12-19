import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { ROUTES } from "../../../routes/routePaths";
import { selectIsAuthed } from "../../auth/authSlice";
import { logoutThunk } from "../../auth/authThunks";

export default function CustomizerProfileMenu() {
  const dispatch = useDispatch();
  const location = useLocation();
  const isAuthed = useSelector(selectIsAuthed);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!menuRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-label="Profile"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex size-9 items-center justify-center rounded-full text-[#252525] transition hover:bg-black/5"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 min-w-36 rounded-sm border border-[#e8e5e0] bg-white p-1 shadow-lg">
          {isAuthed ? (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                dispatch(logoutThunk());
                setOpen(false);
              }}
              className="w-full rounded-sm px-3 py-2 text-left font-sans text-sm text-[#252525] hover:bg-[#f5f3f0]"
            >
              Logout
            </button>
          ) : (
            <Link
              to={ROUTES.LOGIN}
              state={{ from: location }}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block rounded-sm px-3 py-2 font-sans text-sm text-[#252525] hover:bg-[#f5f3f0]"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
