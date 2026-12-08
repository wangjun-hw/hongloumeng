import { Link } from 'react-router-dom'
import { DIVISIONS, type Division } from '../data/divisions'
import { NAV_ITEMS } from './SiteHeader'

type SiteFooterProps = {
  division: Division
}

/** 版记：一条发丝线上排校勘记、分册目录与版次 */
export function SiteFooter({ division }: SiteFooterProps) {
  const index = DIVISIONS.findIndex((d) => d.id === division.id)
  const next = DIVISIONS[(index + 1) % DIVISIONS.length]

  return (
    <footer className="site-footer leaf-foot">
      <div className="wrap footer__inner">
        <p className="footer__colophon">
          <span>红楼梦研习馆</span>
          <span>{division.no} · {division.label}</span>
          <span>据人民文学出版社通行本（一百二十回）校录</span>
          <span>内部研习用 · 非卖品</span>
        </p>

        <div className="footer__top">
          <div className="footer__about">
            <div className="footer__name">红楼梦研习馆</div>
            <p className="footer__motto">
              悲喜千般同幻渺，古今一梦尽荒唐。
              <br />
              谩言红袖啼痕重，更有情痴抱恨长。
            </p>
            <p className="small footer__note">
              以人民文学出版社通行本为参照，整理章回、人物、园景、诗词与名物，供研读《红楼梦》之用。
              回目、引文若有异文，以通行本为准。
            </p>
          </div>

          <div>
            <p className="footer__col-title">分册</p>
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

          <div className="footer__next">
            <p className="footer__col-title">下一分册</p>
            <Link to={next.to} className="footer__next-link">
              <span className="footer__next-no">{next.no}</span>
              <span className="footer__next-name">{next.label}</span>
            </Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p>曹雪芹 著 · 清</p>
          <p>石頭記 · 甲戌本 · 脂硯齋評</p>
          <p>开卷不读红楼梦，读尽诗书也枉然</p>
        </div>
      </div>
    </footer>
  )
}
