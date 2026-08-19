export function StudioHeader() {
  return (
    <header className="siteHeader">
      <div className="brand">ATELIER <span>08</span></div>
      <div className="season">数字时装工作室<br />创立于 2026</div>
      <nav className="topNav" aria-label="主导航">
        <button className="active" type="button">工作台</button>
        <button type="button">灵感库</button>
        <button type="button">我的系列</button>
      </nav>
      <div className="avatar" role="img" aria-label="用户头像" />
    </header>
  );
}
