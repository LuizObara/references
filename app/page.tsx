import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans flex flex-col items-center justify-center min-h-screen p-4 sm:p-20 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <main className="flex flex-col gap-8 items-center w-full max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold text-center">
          Referências da Apresentação
        </h1>
        <p className="text-center text-sm sm:text-base text-gray-600 dark:text-gray-400">
          Abaixo estão os links utilizados como base para a apresentação:
        </p>

        <ul className="list-inside flex flex-col gap-4 text-center">
          <li>
            <Link
              href="https://noticias.uol.com.br/ultimas-noticias/rfi/2025/06/13/indice-da-pizza-previu-ataque-de-israel-ao-ira-teoria-inusitada-ganha-forca-na-internet.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              UOL / RFI – Índice da pizza previu ataque de Israel ao Irã
            </Link>
          </li>
          <li>
            <Link
              href="https://www.termometrodapolitica.com.br/internacional/noticia/2025/06/19/pizza-index-como-pedidos-de-pizza-podem-sinalizar-crises-globais/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Termômetro da Política – Pizza Index pode sinalizar crises globais
            </Link>
          </li>
          <li>
            <Link
              href="https://es.wikipedia.org/wiki/Pizza_Meter?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Wikipedia (ES) – Pizza Meter
            </Link>
          </li>
          <li>
            <Link
              href="https://www.fastcompany.com/91352935/pentagon-pizza-index-the-theory-that-surging-pizza-orders-signal-global-crises?"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Fast Company – Pentagon Pizza Index
            </Link>
          </li>
          <li>
            <Link
              href="https://en.wikipedia.org/wiki/Pentagon_pizza_theory"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Wikipedia (EN) – Pentagon pizza theory
            </Link>
          </li>
          <li>
            <Link
              href="https://www.theguardian.com/world/2025/jun/13/pentagon-pizza-delivery-israel-iran-attack?"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              The Guardian – Pentagon pizza delivery & Israel-Iran attack
            </Link>
          </li>
          <li>
            <Link
              href="https://economictimes.indiatimes.com/news/international/global-trends/pentagon-pizza-monitor-predicted-frantic-activity-ahead-of-israels-attack-on-iran-whats-the-truth/articleshow/121883436.cms?"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Economic Times – Pentagon pizza monitor & Israel-Iran
            </Link>
          </li>
        </ul>
      </main>

      <footer className="mt-16 text-sm text-gray-500 dark:text-gray-400 text-center">
        © {new Date().getFullYear()} – Apresentação de André Luiz, Alan
        Fidencio, Joyce, Luiz Obara e Patricia Cardeli
      </footer>
    </div>
  );
}
