import Link from "next/link";
import { redirect } from "next/navigation";
import { discordConfigured, getSession, ownerId } from "@/src/lib/auth";

export const dynamic = "force-dynamic";

const ERRORS = {
  denied: "La connexion Discord a été annulée.",
  state: "La session de connexion a expiré. Réessaie.",
  token: "Discord a refusé l'échange de jeton. Vérifie le secret client.",
  user: "Impossible de lire ton profil Discord.",
  network: "Discord est injoignable pour le moment.",
  not_owner: "Ce compte Discord n'a pas les droits d'administration.",
  config: "La connexion Discord n'est pas encore configurée (variables d'environnement).",
};

export default async function LoginPage({ searchParams }) {
  const { isOwner } = getSession();
  if (isOwner) redirect("/admin");

  const error = searchParams?.error;
  const configured = discordConfigured();
  const ownerConfigured = Boolean(ownerId());

  return (
    <main className="relative grid min-h-screen place-items-center px-6 py-16">
      <div className="bg-layer" aria-hidden="true">
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="grid-lines" />
      </div>

      <div className="relative z-10 w-full max-w-[420px]">
        <div className="admin-card p-8">
          <div className="mb-7 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-[13px]" style={{ color: "var(--muted)" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Retour au site
            </Link>
            <span className="chip">accès privé</span>
          </div>

          <div
            className="mb-5 grid h-12 w-12 place-items-center rounded-2xl"
            style={{ background: "rgba(88,101,242,0.16)", color: "#8b93ff" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.3.7a14.6 14.6 0 0 0-6.2 0L8.6 3a19.8 19.8 0 0 0-4.9 1.5C.9 8.9.1 13.3.4 17.6a19.9 19.9 0 0 0 6 3l.7-1.2c-.8-.3-1.6-.7-2.3-1.2l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4c-.7.5-1.5.9-2.3 1.2l.7 1.2a19.9 19.9 0 0 0 6-3c.4-5-.9-9.4-3.6-13.2ZM8.5 15c-1 0-1.9-.9-1.9-2s.8-2 1.9-2 1.9.9 1.9 2-.8 2-1.9 2Zm7 0c-1 0-1.9-.9-1.9-2s.8-2 1.9-2 1.9.9 1.9 2-.8 2-1.9 2Z" />
            </svg>
          </div>

          <h1 className="display text-[26px]">Espace propriétaire</h1>
          <p className="mt-2.5 text-[13.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
            Ce site se personnalise uniquement avec le compte Discord du propriétaire.
            Connecte-toi pour débloquer le Studio.
          </p>

          {error && (
            <p
              className="mt-5 rounded-xl px-3.5 py-3 text-[12.5px] leading-relaxed"
              style={{ background: "rgba(248,113,113,0.1)", color: "#fca5a5", border: "1px solid rgba(248,113,113,0.3)" }}
              role="alert"
            >
              {ERRORS[error] || "Connexion impossible."}
            </p>
          )}

          {!configured ? (
            <div className="mt-6 rounded-xl border p-4 text-[12.5px] leading-relaxed" style={{ borderColor: "color-mix(in srgb, var(--text) 12%, transparent)", color: "var(--muted)" }}>
              <strong className="text-[color:var(--text)]">Configuration requise.</strong>
              <br />
              Ajoute <code className="chip !p-1 !text-[11px]">DISCORD_CLIENT_ID</code>,{" "}
              <code className="chip !p-1 !text-[11px]">DISCORD_CLIENT_SECRET</code> et{" "}
              <code className="chip !p-1 !text-[11px]">OWNER_DISCORD_ID</code> dans les variables
              d&apos;environnement, puis redémarre le service.
            </div>
          ) : (
            <a
              href="/api/auth/discord?next=/admin"
              className="btn btn-discord mt-6 w-full"
              data-cursor
              data-cursor-label="Discord"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.3.7a14.6 14.6 0 0 0-6.2 0L8.6 3a19.8 19.8 0 0 0-4.9 1.5C.9 8.9.1 13.3.4 17.6a19.9 19.9 0 0 0 6 3l.7-1.2c-.8-.3-1.6-.7-2.3-1.2l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4c-.7.5-1.5.9-2.3 1.2l.7 1.2a19.9 19.9 0 0 0 6-3c.4-5-.9-9.4-3.6-13.2ZM8.5 15c-1 0-1.9-.9-1.9-2s.8-2 1.9-2 1.9.9 1.9 2-.8 2-1.9 2Zm7 0c-1 0-1.9-.9-1.9-2s.8-2 1.9-2 1.9.9 1.9 2-.8 2-1.9 2Z" />
              </svg>
              Se connecter avec Discord
            </a>
          )}

          {configured && !ownerConfigured && (
            <p className="mt-4 text-[12px] leading-relaxed" style={{ color: "var(--muted)" }}>
              ⚠︎ <code>OWNER_DISCORD_ID</code> n&apos;est pas défini : personne ne pourra accéder au Studio.
            </p>
          )}

          <p className="mt-6 border-t pt-5 text-[11.5px] leading-relaxed" style={{ borderColor: "color-mix(in srgb, var(--text) 8%, transparent)", color: "var(--muted)" }}>
            Aucun mot de passe, aucune donnée stockée à part ton identifiant Discord le temps
            de la session (cookie signé, 30 jours).
          </p>
        </div>

        <p className="mt-5 text-center text-[11px] uppercase tracking-[0.2em]" style={{ color: "color-mix(in srgb, var(--muted) 70%, transparent)" }}>
          {ownerConfigured ? "zone réservée" : "configuration en attente"}
        </p>
      </div>
    </main>
  );
}
