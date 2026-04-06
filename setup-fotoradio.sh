#!/bin/bash
# Fotoradio — Hugo project setup script
# Esegui dalla root del progetto Hugo: bash setup-fotoradio.sh

set -e
echo "→ Creazione struttura Fotoradio..."

# ── CONTENT ──────────────────────────────────────────
mkdir -p content/puntate/2019
mkdir -p content/puntate/2020
mkdir -p content/puntate/2021
mkdir -p content/puntate/2025
mkdir -p content/blog/2026
mkdir -p content/pagine

# ── THEME ────────────────────────────────────────────
mkdir -p themes/fotoradio/layouts/_default
mkdir -p themes/fotoradio/layouts/puntate
mkdir -p themes/fotoradio/layouts/blog
mkdir -p themes/fotoradio/layouts/pagine
mkdir -p themes/fotoradio/layouts/partials
mkdir -p themes/fotoradio/static/css
mkdir -p themes/fotoradio/static/js
mkdir -p themes/fotoradio/static/img

# ── STATIC (root) ────────────────────────────────────
mkdir -p static/img

# ── _index.md per le sezioni ─────────────────────────
cat > content/puntate/_index.md << 'EOF'
---
title: "Archivio puntate"
description: "Tutte le puntate di Fotoradio"
---
EOF

cat > content/blog/_index.md << 'EOF'
---
title: "Blog"
description: "Articoli e riflessioni sulla fotografia"
---
EOF

# ── PAGINE STATICHE ───────────────────────────────────
cat > content/pagine/chi-siamo.md << 'EOF'
---
title: "Chi siamo"
layout: "pagina"
---
Fotoradio è un podcast che parla di fotografie.
EOF

cat > content/pagine/contatti.md << 'EOF'
---
title: "Contatti"
layout: "pagina"
---
EOF

cat > content/pagine/fair-use.md << 'EOF'
---
title: "Fair use"
layout: "pagina"
---
EOF

# ── THEME METADATA ────────────────────────────────────
cat > themes/fotoradio/theme.toml << 'EOF'
name = "fotoradio"
license = "MIT"
EOF

echo "✓ Struttura creata."
echo ""
echo "Prossimo passo: copia hugo.toml dalla workspace e il tema."
