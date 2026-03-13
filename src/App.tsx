import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Overview from './pages/Overview';
import Projects from './pages/Projects';
import Settings from './pages/Settings';
import Help from './pages/Help';
import DataExplorer from './pages/DataExplorer';
import Fornecedores from './pages/Fornecedores';
import Solicitacoes from './pages/Solicitacoes';
import Compras from './pages/Compras';
import Estoque from './pages/Estoque';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="projetos" element={<Projects />} />
          <Route path="fornecedores" element={<Fornecedores />} />
          <Route path="solicitacoes" element={<Solicitacoes />} />
          <Route path="compras" element={<Compras />} />
          <Route path="estoque" element={<Estoque />} />
          <Route path="dados" element={<DataExplorer />} />
          <Route path="configuracoes" element={<Settings />} />
          <Route path="ajuda" element={<Help />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
