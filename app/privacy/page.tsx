import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy notice - Looplane",
  description: "What Looplane stores about you, why, and for how long.",
};

/**
 * Anything the school still has to decide is rendered with this component so it
 * is impossible to miss. Search for "TO AGREE" and replace every one of these
 * before real students sign in (see docs/privacy-questions-for-school.md).
 */
function Agree({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded bg-amber-100 px-1.5 py-0.5 font-medium text-amber-900">
      [TO AGREE: {children}]
    </mark>
  );
}

export default function PrivacyPage() {
  return (
    <article className="prose mx-auto max-w-2xl">
      <p className="eyebrow">Privacy</p>
      <h1>Privacy notice</h1>
      <p>
        Looplane is a classroom tool for practising programming. This page
        explains, in plain language, what it stores about you and why. If you
        are a parent or guardian, it is written for you too.
      </p>

      <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
        Draft: the highlighted parts are decisions that the school and the
        person running Looplane still have to agree. This notice is not final
        until none are left.
      </p>

      <h2>Who is responsible for your data</h2>
      <p>
        Data controller: <Agree>school or organisation name, address</Agree>.
        Looplane is run for them by <Agree>who operates the service</Agree>.
        Contact for any privacy question or request:{" "}
        <Agree>email address</Agree>
        {". "}
        Data protection officer, if the school has one:{" "}
        <Agree>name and contact, or &quot;none&quot;</Agree>.
      </p>

      <h2>What we store</h2>
      <ul>
        <li>
          <strong>Your account:</strong> your name, your email address and a
          scrambled (hashed) version of your password. We cannot read your
          password. We also record when the account was created.
        </li>
        <li>
          <strong>Your class:</strong> which class or classes your teacher put
          you in.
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
        see how the class is doing. Legal basis:{" "}
        <Agree>
          e.g. public task of the school, legitimate interest, or consent: the
          school decides
        </Agree>
        .
      </p>
      <p>
        Parent or guardian consent:{" "}
        <Agree>
          whether it is required for students under the age limit, who collects
          it and how it is recorded
        </Agree>
        .
      </p>

      <h2>Who can see it</h2>
      <ul>
        <li>
          <strong>You</strong> see your own progress.
        </li>
        <li>
          <strong>Teachers and administrators</strong> of Looplane can see
          student names, emails, classes, answers and progress.{" "}
          <Agree>which staff have admin access</Agree>
        </li>
        <li>
          <strong>Service providers</strong> that host the app and its database
          process the data on our behalf, and may keep ordinary technical logs
          such as IP addresses:{" "}
          <Agree>
            hosting provider(s), country or region where data is stored, and the
            data processing agreement
          </Agree>
          .
        </li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        Student accounts and everything attached to them:{" "}
        <Agree>
          retention period, e.g. deleted at the end of the school year
        </Agree>
        . Expired sign-in sessions are removed automatically. Server logs:{" "}
        <Agree>log retention period at the host</Agree>. Backups:{" "}
        <Agree>how long backups are kept</Agree>.
      </p>

      <h2>Your rights</h2>
      <p>
        You, or your parent or guardian, can ask us to show you the data we hold
        about you, correct it, delete it, or stop using it for a purpose, and
        you can object to how it is used. Deleting a student account removes
        their name, email, answers, progress and class membership from Looplane.
        Ask via <Agree>the contact above, or your teacher</Agree>. We will
        answer within <Agree>response time, normally one month</Agree>.
      </p>
      <p>
        If you are unhappy with how your data is handled, you can complain to
        the data protection authority: <Agree>name of the authority</Agree>.
      </p>

      <h2>Changes</h2>
      <p>
        If this notice changes in a way that matters, we will tell students and
        their teachers. Last updated: <Agree>date</Agree>.
      </p>

      <p>
        <Link href="/login">Back to sign in</Link>
      </p>
    </article>
  );
}
