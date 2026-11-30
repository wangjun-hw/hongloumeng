import { Link } from 'react-router-dom'
import { Seal } from './Seal'
import { NAV_ITEMS } from './SiteHeader'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer__inner">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              <Seal char="梦" size={54} />
              <div>
                <div className="footer__name">红楼梦研习馆</div>
                <p className="footer__motto">
                  悲喜千般同幻渺，古今一梦尽荒唐。
                  <br />
                  谩言红袖啼痕重，更有情痴抱恨长。
                </p>
              </div>
            </div>
            <p className="small" style={{ marginTop: 22, maxWidth: 460, color: 'rgba(240,230,210,.42)' }}>
              以人民文学出版社通行本（一百二十回）为参照，整理章回、人物、园景、诗词与名物，
              供研读《红楼梦》之用。回目、引文若有异文，以通行本为准。
            </p>
          </div>

          <div>
            <p className="footer__col-title">研读</p>
            <ul className="footer__links">
              {NAV_ITEMS.slice(0, 5).map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer__col-title">专题</p>
            <ul className="footer__links">
              {NAV_ITEMS.slice(5).map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/characters">金陵十二钗</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>红楼梦研习馆 · 仅供学习与欣赏 · 曹雪芹 著 · 清</p>
          <p>石頭記 · 甲戌本 · 脂硯齋評</p>
          <p>开卷不读红楼梦，读尽诗书也枉然</p>
        </div>
      </div>
    </footer>
  )
}
