const DEFAULT_SUPABASE_URL = "https://avstwyeggocmzmnvfxjj.supabase.co";
const DEFAULT_SUPABASE_KEY = "sb_publishable_PMXbPp53lNQr-nTln7GgeQ_Zf2X4sq8";

const needsShopping = (product) => {
  return Boolean(product.necesita_compra) || Number(product.cantidad) <= Number(product.stock_minimo);
};

const createStockCasaModule = ({ config, sender }) => {
  const sc = config.stockCasa || {};
  const baseUrl = String(sc.supabaseUrl || DEFAULT_SUPABASE_URL).replace(/\/+$/, "");
  const apiKey = sc.supabaseKey || DEFAULT_SUPABASE_KEY;
  let accessToken = null;

  const signInIfConfigured = async () => {
    if (!sc.email || !sc.password) return null;
    const res = await fetch(`${baseUrl}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        apikey: apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: sc.email,
        password: sc.password,
      }),
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Auth Supabase falló (${res.status}): ${errText}`);
    }
    const data = await res.json();
    accessToken = data.access_token || null;
    return accessToken;
  };

  const fetchProducts = async (retryAuth = true) => {
    if (!accessToken && sc.email && sc.password) {
      await signInIfConfigured();
    }

    const headers = {
      apikey: apiKey,
      Authorization: `Bearer ${accessToken || apiKey}`,
    };

    const res = await fetch(
      `${baseUrl}/rest/v1/productos?select=*,categorias(id,nombre)&order=nombre.asc`,
      { headers }
    );

    if (res.status === 401 && retryAuth && sc.email && sc.password) {
      accessToken = null;
      await signInIfConfigured();
      return fetchProducts(false);
    }

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Error leyendo productos (${res.status}): ${errText}`);
    }

    return res.json();
  };

  const formatShoppingMessage = (products) => {
    const missing = products.filter(needsShopping);
    if (!missing.length) {
      return "✅ *StockCasa:* ¡No falta comprar nada!";
    }

    const grouped = new Map();
    for (const item of missing) {
      const cat = item.categorias?.nombre || "Sin categoría";
      if (!grouped.has(cat)) grouped.set(cat, []);
      grouped.get(cat).push(item);
    }

    const lines = [`🛒 *StockCasa — Lista de compras (${missing.length}):*`];
    for (const [cat, items] of grouped.entries()) {
      lines.push(`\n*${cat}*`);
      for (const p of items) {
        lines.push(`• ${p.nombre}: ${p.cantidad} ${p.unidad || "u."} (mín: ${p.stock_minimo})`);
      }
    }
    return lines.join("\n");
  };

  const handleCommand = async (jid, text) => {
    const trimmed = text.trim();
    const lower = trimmed.toLowerCase();

    if (lower === "!compras" || lower === "!faltantes") {
      try {
        const products = await fetchProducts();
        await sender.sendText(jid, formatShoppingMessage(products));
      } catch (err) {
        console.error("[StockCasa]", err.message);
        await sender.sendText(
          jid,
          `❌ No pude consultar StockCasa.\nDetalle: ${err.message}\n(Si activaste RLS en Supabase, agregá \`email\` y \`password\` en \`config.json -> stockCasa\`).`
        );
      }
      return true;
    }

    if (lower === "!stock" || lower.startsWith("!stock ")) {
      const query = trimmed.slice(6).trim().toLowerCase();
      try {
        const products = await fetchProducts();
        if (!query) {
          await sender.sendText(jid, formatShoppingMessage(products));
          return true;
        }
        const matches = products.filter((p) => p.nombre.toLowerCase().includes(query));
        if (!matches.length) {
          await sender.sendText(jid, `🔍 No encontré productos que coincidan con "${query}".`);
          return true;
        }
        const lines = [`📦 *StockCasa — Resultados para "${query}":*`];
        for (const p of matches.slice(0, 15)) {
          const flag = needsShopping(p) ? "🛒 COMPRAR" : "✅ OK";
          lines.push(`• *${p.nombre}*: ${p.cantidad} ${p.unidad || "u."} (${flag})`);
        }
        await sender.sendText(jid, lines.join("\n"));
      } catch (err) {
        console.error("[StockCasa]", err.message);
        await sender.sendText(jid, `❌ Error consultando StockCasa: ${err.message}`);
      }
      return true;
    }

    return false;
  };

  return { handleCommand };
};

module.exports = { createStockCasaModule };
