import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, createContext, useContext } from "react";
import MainLayout from "@/components/layout/MainLayout";
import Dashboard from "@/pages/Dashboard";
import Calculators from "@/pages/Calculators";
import Diagrams from "@/pages/Diagrams";
import Troubleshooting from "@/pages/Troubleshooting";
import Converter from "@/pages/Converter";
import Symbols from "@/pages/Symbols";
import Documentation from "@/pages/Documentation";
import "./App.css";

export interface CapabilityInfo {
  id: string;
  name: string;
  color: string;
  description: string;
  details: string;
}

export const CAPABILITIES: CapabilityInfo[] = [
  {
    id: "architecture",
    name: "Arquitetura de Sistemas",
    color: "#C8D9E8",
    description:
      "Projete sistemas distribuídos, defina protocolos de comunicação (MQTT, OPC-UA) e modele redes industriais.",
    details:
      "Estruture sistemas SCADA, MES e ERP. Defina topologias de rede, redundância e failover para ambientes industriais críticos.",
  },
  {
    id: "robotics",
    name: "Robótica & Automação",
    color: "#D8E4D2",
    description:
      "Programe robôs industriais, células de manufatura e sistemas de visão computacional.",
    details:
      "Desenvolva programas para robots ABB, KUKA, FANUC. Integre sensores de visão, force torque e controle colaborativo.",
  },
  {
    id: "power",
    name: "Distribuição de Energia",
    color: "#F4E6BE",
    description:
      "Dimensione transformadores, cabos, proteções e sistemas de compensação de reativo.",
    details:
      "Calcule quedas de tensão, curto-circuito, seletividade e coordenação de proteções. Projeto de subestações e painéis elétricos.",
  },
  {
    id: "safety",
    name: "Segurança & Compliance",
    color: "#E8C8C8",
    description:
      "Aplique normas NR-10, NR-12, IEC 60204 e ISO 13849 em projetos elétricos e de automação.",
    details:
      "Realize análises de risco, definição de categorias de segurança, projeto de circuitos de segurança com relés e controladores dedicados.",
  },
  {
    id: "signals",
    name: "Processamento de Sinais",
    color: "#E2D4E8",
    description:
      "Filtre, amplifique e condicione sinais de sensores analógicos e digitais.",
    details:
      "Projete circuitos de condicionamento de sinais, filtros passa-baixa, passa-alta e instrumentação para sensores industriais 4-20mA, 0-10V.",
  },
  {
    id: "control",
    name: "Controle Industrial",
    color: "#F0D9C8",
    description:
      "Implemente malhas de controle PID, lógica sequencial e controle em cascata.",
    details:
      "Sintonize controladores PID, projete malhas de controle de temperatura, pressão, vazão e nível. Implemente controle preditivo e fuzzy.",
  },
  {
    id: "plc",
    name: "CLP & IHM",
    color: "#C8D9E8",
    description:
      "Programe CLPs Siemens, Rockwell, Schneider e desenvolva telas de IHM intuitivas.",
    details:
      "Desenvolva em Ladder, FBD, SCL e ST. Crie telas de operação, alarmes, tendências e relatórios para supervisórios.",
  },
  {
    id: "sensors",
    name: "Integração de Sensores",
    color: "#D8E4D2",
    description:
      "Selecione e integre sensores de temperatura, pressão, proximidade, visão e encoder.",
    details:
      "Especifique sensores industriais, defina interfaces de comunicação e integre com sistemas de controle e supervisão.",
  },
  {
    id: "docs",
    name: "Documentação de Projetos",
    color: "#F4E6BE",
    description:
      "Gere diagramas elétricos, lista de materiais e relatórios técnicos automaticamente.",
    details:
      "Crie diagramas unifilares, multifilares, de blocos e P&ID. Gere BOMs, especificações técnicas e manuais de operação.",
  },
  {
    id: "code",
    name: "Geração de Código",
    color: "#E8C8C8",
    description:
      "Gere código ladder, Structured Text e scripts Python para automação.",
    details:
      "Automação de programação de CLPs, geração de scripts para coleta de dados, análise e relatórios.",
  },
];

interface AppContextType {
  activeCapability: string | null;
  setActiveCapability: (id: string | null) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

const AppContext = createContext<AppContextType>({
  activeCapability: null,
  setActiveCapability: () => {},
  sidebarOpen: true,
  setSidebarOpen: () => {},
});

export const useAppContext = () => useContext(AppContext);

function App() {
  const [activeCapability, setActiveCapability] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <AppContext.Provider
      value={{
        activeCapability,
        setActiveCapability,
        sidebarOpen,
        setSidebarOpen,
      }}
    >
      <HashRouter>
        <Routes>
          <Route element={<MainLayout />}>
            {/* CORREÇÃO: rota raiz vai direto ao Dashboard */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/calculadoras" element={<Calculators />} />
            <Route path="/diagramas" element={<Diagrams />} />
            <Route path="/troubleshooting" element={<Troubleshooting />} />
            <Route path="/conversor" element={<Converter />} />
            <Route path="/simbolos" element={<Symbols />} />
            <Route path="/documentacao" element={<Documentation />} />
            {/* CORREÇÃO: qualquer rota desconhecida redireciona ao Dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppContext.Provider>
  );
}

export default App;
