import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy notice - Looplane",
  description: "What Looplane stores about you, why, and for how long.",
};

export default function PrivacyPage() {
  return (
    <article className="prose mx-auto max-w-2xl">
      <p className="eyebrow">Privacy</p>
      <h1>Privacy notice</h1>
      <p>
        Looplane is a classroom tool for practising programming. This page
        explains, in plain language, what it stores about you and why. Looplane
        is for people aged 18 or over.
      </p>

      <h2>Who is responsible for your data</h2>
      <p>
        The data controller is Tomás, an individual teacher who runs Looplane
        for their own students. Contact for any privacy question or request:{" "}
        <a href="mailto:tomaslopes.dev@gmail.com">tomaslopes.dev@gmail.com</a>.
        There is no data protection officer.
      </p>

      <h2>What we store</h2>
      <ul>
        <li>
          <strong>Your account:</strong> your name, your email address and a
          scrambled (hashed) version of your password. We cannot read your
          password. We also record when the account was created.
        </li>
        <li>
          <strong>Your class:</strong> which class or classes you were put in.
        </li>
        <li>
          <strong>Your interests:</strong> the themes you tick in Settings. This
          is optional.
        </li>
        <li>
          <strong>Your work:</strong> every answer you submit, whether it was
          correct, which attempt it was, and when you sent it. We also keep, for
          each challenge, how many attempts you made, when you started and when
          you solved it.
        </li>
        <li>
          <strong>Sign-in records:</strong> your invite code (stored only in
          hashed form, with when it was used), your sign-in sessions (hashed
          token, when it started, when it was last used and when it expires)
          and, to stop password guessing, a count of recent failed sign-ins for
          your email (stored hashed, kept for a short window).
        </li>
      </ul>
      <p>
        We do not ask for your date of birth, address, phone number or photo. We
        do not run your code: Looplane only checks the answers you type in.
      </p>

      <h2>What we do not do</h2>
      <ul>
        <li>
          No advertising, and we do not sell or share your data for profit.
        </li>
        <li>
          No analytics or tracking tools, and no third-party scripts or fonts in
          the pages.
        </li>
        <li>
          Your answers are not made public. Other students cannot see them.
        </li>
      </ul>

      <h2>Cookies</h2>
      <p>
        Looplane sets one cookie, <code>challenge_session</code>. It keeps you
        signed in for up to 14 days or until you sign out. It is strictly
        necessary for the site to work, so it does not need a consent banner. It
        is not used for tracking.
      </p>

      <h2>Why we use your data</h2>
      <p>
        To let you sign in, to show you your progress, and to let your teacher
        see how the class is doing. Legal basis: our legitimate interest in
        running the course you signed up for. Because Looplane is for adults
        only, no parental consent is needed.
      </p>

      <h2>Who can see it</h2>
      <ul>
        <li>
          <strong>You</strong> see your own progress.
        </li>
        <li>
          <strong>The administrator</strong> (Tomás, the only person with admin
          access) can see student names, emails, classes, answers and progress.
        </li>
        <li>
          <strong>Service providers</strong> process the data on our behalf and
          may keep ordinary technical logs such as IP addresses. The app is
          hosted on Vercel and runs in Dublin, Ireland. The database is hosted
          on Supabase in Ireland (EU).
        </li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        Student accounts and everything attached to them are deleted at the end
        of the course or school year they belong to. Expired sign-in sessions
        are removed automatically. Server logs are kept by the hosting providers
        for the short period their own policies set. Backups follow the database
        provider&apos;s schedule and are overwritten over time.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us to show you the data we hold about you, correct it,
        delete it, or stop using it for a purpose, and you can object to how it
        is used. Deleting a student account removes their name, email, answers,
        progress and class membership from Looplane. Ask by emailing the contact
        above. We will answer within one month.
      </p>
      <p>
        If you are unhappy with how your data is handled, you can complain to
        the data protection authority. In Portugal this is the CNPD (
        <a href="https://www.cnpd.pt">cnpd.pt</a>).
      </p>

      <h2>Changes</h2>
      <p>
        If this notice changes in a way that matters, we will tell students.
        Last updated: 4 December 2026.
      </p>

      <p>
        <Link href="/login">Back to sign in</Link>
      </p>
    </article>
  );
}
