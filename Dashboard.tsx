import { useAppContext, CAPABILITIES } from "@/App";
import {
  LayoutDashboard,
  Calculator,
  CircuitBoard,
  Wrench,
  ArrowLeftRight,
  BookOpen,
  FileText,
  ChevronRight,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/calculadoras", icon: Calculator, label: "Calculadoras" },
  { path: "/diagramas", icon: CircuitBoard, label: "Diagramas" },
  { path: "/troubleshooting", icon: Wrench, label: "Troubleshooting" },
  { path: "/conversor", icon: ArrowLeftRight, label: "Conversor" },
  { path: "/simbolos", icon: BookOpen, label: "Símbolos" },
  { path: "/documentacao", icon: FileText, label: "Documentação" },
];

export default function Sidebar() {
  const { sidebarOpen, activeCapability, setActiveCapability } = useAppContext();
  const location = useLocation();

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 260, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0 overflow-hidden hidden lg:flex flex-col border-r"
          style={{
            background: "rgba(246, 239, 232, 0.7)",
            backdropFilter: "blur(10px)",
            borderColor: "rgba(31, 28, 23, 0.08)",
          }}
        >
          <div className="flex-1 overflow-y-auto py-4 px-3">
            {/* Main Nav */}
            <div className="mb-6">
              <p
                className="text-[10px] font-semibold uppercase tracking-wider px-3 mb-2"
                style={{ color: "#A68A64" }}
              >
                Menu Principal
              </p>
              <nav className="space-y-0.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200 group relative overflow-hidden"
                      style={{
                        background: isActive ? "rgba(31, 28, 23, 0.06)" : "transparent",
                        color: isActive ? "#1F1C17" : "#A68A64",
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.background = "rgba(31, 28, 23, 0.04)";
                          e.currentTarget.style.color = "#1F1C17";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.color = "#A68A64";
                        }
                      }}
                    >
                      <item.icon size={16} />
                      <span className="font-medium">{item.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="nav-indicator"
                          className="absolute right-2"
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight size={12} />
                        </motion.div>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Capabilities */}
            <div>
              <p
                className="text-[10px] font-semibold uppercase tracking-wider px-3 mb-2"
                style={{ color: "#A68A64" }}
              >
                Habilidades
              </p>
              <div className="space-y-1">
                {CAPABILITIES.map((cap) => (
                  <button
                    key={cap.id}
                    onClick={() =>
                      setActiveCapability(
                        activeCapability === cap.id ? null : cap.id
                      )
                    }
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-full text-xs transition-all duration-300 text-left"
                    style={{
                      background:
                        activeCapability === cap.id
                          ? cap.color
                          : "rgba(255,255,255,0.4)",
                      color: "#1F1C17",
                      border:
                        activeCapability === cap.id
                          ? `1px solid ${cap.color}`
                          : "1px solid transparent",
                      transform:
                        activeCapability === cap.id
                          ? "scale(1.02)"
                          : "scale(1)",
                    }}
                    onMouseEnter={(e) => {
                      if (activeCapability !== cap.id) {
                        e.currentTarget.style.background = `${cap.color}80`;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (activeCapability !== cap.id) {
                        e.currentTarget.style.background =
                          "rgba(255,255,255,0.4)";
                      }
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: cap.color }}
                    />
                    <span className="truncate">{cap.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Capability detail panel */}
          <AnimatePresence>
            {activeCapability && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-t overflow-hidden"
                style={{
                  borderColor: "rgba(31, 28, 23, 0.08)",
                  background: "rgba(255,255,255,0.5)",
                }}
              >
                <div className="p-4">
                  {CAPABILITIES.filter((c) => c.id === activeCapability).map(
                    (cap) => (
                      <div key={cap.id}>
                        <h4
                          className="text-sm font-semibold mb-1"
                          style={{ color: "#1F1C17" }}
                        >
                          {cap.name}
                        </h4>
                        <p
                          className="text-xs leading-relaxed"
                          style={{ color: "#A68A64" }}
                        >
                          {cap.details}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
