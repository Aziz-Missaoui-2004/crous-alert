import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de confidentialité — CROUS Alert",
  description: "Découvrez comment CROUS Alert traite les données liées aux comptes, aux surveillances et aux notifications.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <article className="space-y-7 rounded-xl border border-[var(--border)] bg-[var(--panel)] p-6 leading-relaxed sm:p-10">
        <header className="space-y-3">
          <Link href="/connexion" className="text-sm text-blue-300 underline underline-offset-4">Retour à la connexion</Link>
          <h1 className="text-3xl font-semibold text-[var(--heading)]">Politique de confidentialité</h1>
          <p>CROUS Alert est un service privé et indépendant du CROUS, administré par Aziz Missaoui. Il surveille les annonces publiques de logements étudiants et envoie des alertes selon les critères choisis par chaque utilisateur.</p>
        </header>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-[var(--heading)]">Données du compte et des surveillances</h2>
          <p>Le service traite votre nom, votre prénom, votre adresse e-mail et le statut de votre compte pour gérer les demandes d’accès et l’authentification. Supabase Auth gère les mots de passe et la session de connexion.</p>
          <p>Le service enregistre les critères de vos surveillances, les annonces qui y correspondent et l’état des notifications. Il utilise ces données pour effectuer les recherches, afficher les résultats et suivre les envois. Des journaux techniques servent à diagnostiquer les erreurs du service.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-[var(--heading)]">Utilisation de Gmail et de Google OAuth</h2>
          <p>Seul l’administrateur autorise l’accès Google pour le compte Gmail expéditeur du service. CROUS Alert utilise l’autorisation <code>gmail.send</code> pour envoyer les alertes. Cette autorisation ne donne pas accès à la lecture de la boîte Gmail ni aux contacts. Les destinataires n’ont pas à connecter de compte Google.</p>
          <p>Pour chaque alerte, Google reçoit l’adresse du destinataire et le contenu du message, qui présente les logements correspondants et leurs liens officiels. La configuration OAuth et le jeton de renouvellement sont conservés dans les secrets Supabase et utilisés par le worker côté serveur. L’accès Google sert exclusivement à l’envoi des alertes.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-[var(--heading)]">Prestataires et protection des données</h2>
          <p>Vercel héberge l’interface, Supabase fournit l’authentification, la base de données et le worker, et Google assure l’envoi des e-mails. Le worker transmet la ville et, lorsqu’il est renseigné, le code postal au service de géocodage pour localiser la zone de recherche. Les règles d’accès en base limitent la consultation des surveillances et des alertes aux comptes concernés.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-[var(--heading)]">Conservation et demandes</h2>
          <p>Les données associées au compte sont conservées pour faire fonctionner le service. Vous pouvez modifier, mettre en pause ou supprimer une surveillance depuis votre espace. Pour accéder à vos données, les corriger ou demander la suppression de votre compte et des données associées, écrivez à Aziz Missaoui à l’adresse indiquée ci-dessous.</p>
          <a className="break-words text-blue-300 underline underline-offset-4" href="mailto:aziz.missaoui.2004@gmail.com">aziz.missaoui.2004@gmail.com</a>
        </section>
      </article>
    </main>
  );
}
