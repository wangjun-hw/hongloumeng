/**
 * 装订：左页边两枚打孔，一枚乳白胶版压在沟与纸叶的接缝上。
 * 纯装饰，固定在视口左侧（随滚动不动的装订边）。
 */
export function Binding() {
  return (
    <div className="binding" aria-hidden="true">
      <span className="binding__acetate" />
      <span className="binding__hole binding__hole--a" />
      <span className="binding__hole binding__hole--b" />
      <span className="binding__rule" />
    </div>
  )
}
