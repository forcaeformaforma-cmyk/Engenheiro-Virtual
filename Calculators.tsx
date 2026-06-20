/* =============================================
   Engenheiro Virtual — Estilos Globais
   ============================================= */

/* Animações de entrada */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-12px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.anim-fade-up {
  animation: fadeInUp 0.35s ease forwards;
}

.anim-fade-left {
  animation: fadeInLeft 0.35s ease forwards;
}

.pulse-indicator {
  animation: pulse-dot 2s infinite;
}

/* Scrollbar personalizada */
.custom-scroll::-webkit-scrollbar {
  width: 4px;
}

.custom-scroll::-webkit-scrollbar-thumb {
  background: rgba(166, 138, 100, 0.3);
  border-radius: 4px;
}

/* Cards base */
.ev-card {
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(31, 28, 23, 0.07);
  border-radius: 12px;
  backdrop-filter: blur(8px);
}

/* Tags / badges */
.ev-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

/* Inputs globais */
.ev-input {
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(31, 28, 23, 0.12);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 13px;
  color: #1F1C17;
  width: 100%;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.ev-input:focus {
  border-color: #A68A64;
  box-shadow: 0 0 0 2px rgba(166, 138, 100, 0.15);
}

/* Botões primário/secundário */
.ev-btn-primary {
  background: #1F1C17;
  color: #F6EFE8;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s, transform 0.1s;
  letter-spacing: 0.03em;
}

.ev-btn-primary:hover {
  opacity: 0.88;
}

.ev-btn-primary:active {
  transform: scale(0.98);
}

.ev-btn-secondary {
  background: rgba(31, 28, 23, 0.06);
  color: #1F1C17;
  border: none;
  border-radius: 8px;
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s;
}

.ev-btn-secondary:hover {
  background: rgba(31, 28, 23, 0.1);
}

/* Status indicators */
.status-ok { color: #2a6b3f; background: #D8E4D2; }
.status-warn { color: #7a5a1a; background: #F4E6BE; }
.status-err { color: #7a2020; background: #E8C8C8; }
.status-crit { color: #fff; background: #c44; }
