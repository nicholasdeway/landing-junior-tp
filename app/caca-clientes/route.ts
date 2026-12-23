import { readFileSync } from "node:fs"
import { join } from "node:path"

// Página de vendas do Caça-Clientes. O conteúdo fica em pagina.html, nesta pasta;
// as imagens ficam em public/caca-clientes. Não usa nada do restante do site.
export const dynamic = "force-static"

export function GET() {
  const html = readFileSync(join(process.cwd(), "app/caca-clientes/pagina.html"), "utf8")
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
}
