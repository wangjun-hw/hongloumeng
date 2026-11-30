import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { PageHeader } from './components/PageHeader'
import { Home } from './pages/Home'
import { Chapters } from './pages/Chapters'
import { ChapterDetail } from './pages/ChapterDetail'
import { Characters } from './pages/Characters'
import { CharacterDetail } from './pages/CharacterDetail'
import { Garden } from './pages/Garden'
import { Poetry } from './pages/Poetry'
import { PoemDetail } from './pages/PoemDetail'
import { History } from './pages/History'
import { Literature } from './pages/Literature'
import { LiteratureDetail } from './pages/LiteratureDetail'
import { Artifacts } from './pages/Artifacts'
import { Clothing } from './pages/Clothing'
import { Film } from './pages/Film'

function NotFound() {
  return (
    <div className="page">
      <PageHeader
        eyebrow="LOST · 迷津"
        title="迷津"
        seal="渡"
        index="卷外"
        desc={<p>「迷津内水响如雷，竟有许多夜叉海鬼，将宝玉拖将下去。」此页不在卷中，请循原路返回。</p>}
      />
      <div className="wrap" style={{ paddingBlock: 80, textAlign: 'center' }}>
        <Link to="/" className="btn btn--primary">
          重返首页
        </Link>
      </div>
    </div>
  )
}

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="chapters" element={<Chapters />} />
          <Route path="chapters/:id" element={<ChapterDetail />} />
          <Route path="characters" element={<Characters />} />
          <Route path="characters/:id" element={<CharacterDetail />} />
          <Route path="garden" element={<Garden />} />
          <Route path="poetry" element={<Poetry />} />
          <Route path="poetry/:id" element={<PoemDetail />} />
          <Route path="history" element={<History />} />
          <Route path="literature" element={<Literature />} />
          <Route path="literature/:id" element={<LiteratureDetail />} />
          <Route path="artifacts" element={<Artifacts />} />
          <Route path="clothing" element={<Clothing />} />
          <Route path="film" element={<Film />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
