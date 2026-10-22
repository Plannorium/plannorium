"""Approved Bar Nib geometry; hole and slit reveal the background."""

def svg(size=32):
    slit = '<path d="M50 84 V63" stroke="black" stroke-width="2.6" stroke-linecap="round"/>' if size >= 24 else ''
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><title>Plannorium Sign</title>'
            '<defs><mask id="nib"><rect width="100" height="100" fill="white"/>'
            '<circle cx="50" cy="58" r="3.2" fill="black"/>' + slit + '</mask></defs>'
            '<rect x="20" y="26" width="16" height="52" rx="6" fill="#E9E5DC"/>'
            '<rect x="64" y="26" width="16" height="52" rx="6" fill="#E9E5DC"/>'
            '<path d="M41.5 14 H58.5 V60 L50 86 L41.5 60 Z" fill="#10B981" mask="url(#nib)"/></svg>\n')
