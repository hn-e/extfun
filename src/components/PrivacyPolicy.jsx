import { Link } from "react-router-dom";
import SEO from "./SEO";

const PrivacyPolicy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy — Extroverts"
        description="Privacy Policy for Extroverts. We collect only the minimum information needed to run the Extroverts mobile app and never sell your personal information."
        path="/privacy"
      />
      <div className="min-h-screen bg-black px-6 py-16 text-white sm:px-12 md:px-24 lg:px-40">
        <Link
          to="/"
          className="mb-12 inline-block text-sm text-white/40 transition-colors hover:text-white/80"
        >
          &larr; Back
        </Link>

        <h1 className="font-general text-3xl font-bold uppercase tracking-wider sm:text-4xl">
          Privacy Policy for Extroverts
        </h1>
        <div className="mt-3 space-y-1 text-sm text-white/50">
          <p>Effective Date: December 4, 2026</p>
          <p>
            Contact Email:{" "}
            <a
              href="mailto:himanshu@extroverts.app"
              className="text-white/80 underline transition-colors hover:text-white"
            >
              himanshu@extroverts.app
            </a>
          </p>
          <p>
            Website:{" "}
            <a
              href="https://extroverts.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 underline transition-colors hover:text-white"
            >
              https://extroverts.app
            </a>
          </p>
        </div>

        <p className="mt-8 font-robert-regular leading-relaxed text-white/80">
          Extroverts (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;)
          respects your privacy and collects only the minimum information needed
          to run the Extroverts mobile app (com.pro.nubpack). We do not sell
          your personal information, run third-party ads, or track you across
          third-party apps or websites.
        </p>

        <div className="mt-12 space-y-10 text-white/70">
          <section>
            <h2 className="mb-3 font-general text-lg font-semibold text-white">
              1. Eligibility (18+ Only)
            </h2>
            <p className="font-robert-regular leading-relaxed">
              Extroverts is strictly intended for adults aged 18 and older.
              During sign-up, we collect your date of birth solely to verify
              that you meet the minimum age requirement and to display basic age
              information where applicable. We do not knowingly collect personal
              information from anyone under 18. If we learn an account belongs
              to someone under 18, we will remove it.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="font-general text-lg font-semibold text-white">
              2. Information We Collect
            </h2>

            <div>
              <h3 className="mb-2 font-general text-base font-semibold text-white/90">
                A. Account &amp; Profile Information
              </h3>
              <p className="mb-3 font-robert-regular leading-relaxed">
                When you create an account (using Email verification, Sign in
                with Apple, or Google Sign-In), we collect only:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 font-robert-regular leading-relaxed">
                <li>Name and Username</li>
                <li>Email Address</li>
                <li>Date of Birth (for 18+ eligibility verification)</li>
                <li>
                  Pronouns (used for profile display and women-only event
                  eligibility where selected by a host)
                </li>
                <li>Profile Photos you choose to upload</li>
                <li>
                  Optional Social Links (Instagram, Snapchat, or LinkedIn
                  links/handles you voluntarily add to your profile)
                </li>
                <li>
                  City Association (cityId) so events in your city are shown
                </li>
              </ul>
              <p className="mt-3 font-robert-regular leading-relaxed">
                We do not collect phone numbers, government IDs, or your device
                contact list for personal user accounts.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-general text-base font-semibold text-white/90">
                B. Device Location (Used On-Device Only)
              </h3>
              <p className="mb-3 font-robert-regular leading-relaxed">
                If you grant foreground (&ldquo;While Using the App&rdquo;)
                location permission:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 font-robert-regular leading-relaxed">
                <li>
                  Your live GPS coordinates are used strictly on-device while
                  the app is open to detect your city and display distances to
                  nearby events on the Discovery map.
                </li>
                <li>
                  We do not track your background location, and we do not store
                  your personal live GPS coordinates on our servers.
                </li>
                <li>
                  Only coarse local caches (such as your detected city name and
                  public place lookups) are stored locally on your device.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 font-general text-base font-semibold text-white/90">
                C. Events, Chats, &amp; Map Announcements (User-Generated
                Content)
              </h3>
              <p className="mb-3 font-robert-regular leading-relaxed">
                When you participate in the app, we store the content you
                voluntarily post:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 font-robert-regular leading-relaxed">
                <li>
                  <span className="font-semibold text-white/90">
                    Hosted or Joined Events:
                  </span>{" "}
                  Event title, description, date/time, preferences, uploaded
                  event flyers/memories, superlative awards, and the venue
                  address and coordinates you explicitly choose for a public
                  event (confidential/restricted events hide venue details from
                  non-members).
                </li>
                <li>
                  <span className="font-semibold text-white/90">
                    Discovery Map Announcements:
                  </span>{" "}
                  Short notes, reactions, and the selected map spot you choose
                  to post at.
                </li>
                <li>
                  <span className="font-semibold text-white/90">
                    Event Group Chats:
                  </span>{" "}
                  Messages and images you send inside event chats.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 font-general text-base font-semibold text-white/90">
                D. Optional Business Spotlight Submissions
              </h3>
              <p className="font-robert-regular leading-relaxed">
                If a business or venue owner voluntarily submits a venue via
                Spotlight for Business, we collect the submitted venue name,
                venue address, venue photos, contact name, business email, and
                business phone number strictly for reviewing and displaying the
                venue listing.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-general text-base font-semibold text-white/90">
                E. Push Notifications
              </h3>
              <p className="font-robert-regular leading-relaxed">
                If you enable notifications, we store your device&rsquo;s push
                notification token so we can notify you about event invites,
                requests, messages, and event reminders. You can disable
                notifications anytime in your device settings or inside the app
                (Settings &rarr; Notifications).
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-general text-base font-semibold text-white/90">
                F. In-App Purchases
              </h3>
              <p className="font-robert-regular leading-relaxed">
                Optional purchases (such as VIP passes, invite packs, or
                Spotlight listings) are processed directly through Apple App
                Store or Google Play using RevenueCat to verify entitlements via
                your anonymous app user ID. We never collect or have access to
                your credit card or banking information.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-3 font-general text-lg font-semibold text-white">
              3. How We Use Your Information
            </h2>
            <p className="mb-3 font-robert-regular leading-relaxed">
              We use the information above solely to:
            </p>
            <ul className="list-disc space-y-1.5 pl-5 font-robert-regular leading-relaxed">
              <li>Create and authenticate your account.</li>
              <li>
                Connect you with events, hosts, and attendees in your city.
              </li>
              <li>
                Display optional social links you choose to share on your
                profile.
              </li>
              <li>
                Power real-time event chats, map announcements, and push
                notifications you opt into.
              </li>
              <li>
                Verify in-app purchases and prevent spam, abuse, or safety
                violations.
              </li>
            </ul>
            <p className="mt-3 font-robert-regular leading-relaxed">
              We never sell, rent, or trade your data, and we do not use
              advertising SDKs or cross-app tracking.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-general text-lg font-semibold text-white">
              4. Third-Party Service Providers
            </h2>
            <p className="mb-3 font-robert-regular leading-relaxed">
              To operate the app reliably, limited data is processed by trusted
              infrastructure providers strictly on our behalf:
            </p>
            <ul className="list-disc space-y-1.5 pl-5 font-robert-regular leading-relaxed">
              <li>
                <span className="font-semibold text-white/90">Appwrite</span>{" "}
                &mdash; Authentication, user/event database storage, and
                uploaded image storage.
              </li>
              <li>
                <span className="font-semibold text-white/90">
                  Google Firebase (Firestore)
                </span>{" "}
                &mdash; Real-time event group chat messages and Discovery map
                announcements.
              </li>
              <li>
                <span className="font-semibold text-white/90">
                  Apple Sign-In &amp; Google Sign-In
                </span>{" "}
                &mdash; Account authentication when you choose those sign-in
                options.
              </li>
              <li>
                <span className="font-semibold text-white/90">
                  Expo Notifications / Apple APNs / Google FCM
                </span>{" "}
                &mdash; Push notification delivery.
              </li>
              <li>
                <span className="font-semibold text-white/90">
                  RevenueCat, Apple App Store, &amp; Google Play
                </span>{" "}
                &mdash; In-app purchase processing and receipt verification.
              </li>
              <li>
                <span className="font-semibold text-white/90">Ola Maps</span>{" "}
                &mdash; Map rendering and place/address search.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-general text-lg font-semibold text-white">
              5. Data Retention &amp; Account Deletion
            </h2>
            <p className="mb-3 font-robert-regular leading-relaxed">
              You are always in control of your data:
            </p>
            <ul className="list-disc space-y-1.5 pl-5 font-robert-regular leading-relaxed">
              <li>
                You can edit your name, username, photos, and social links
                anytime in the app.
              </li>
              <li>
                <span className="font-semibold text-white/90">
                  Account Deletion:
                </span>{" "}
                You can delete your account in Settings &rarr; Danger Zone
                &rarr; Delete Account (scheduled for permanent removal after a
                14-day grace period, during which signing back in cancels
                deletion), or email{" "}
                <a
                  href="mailto:himanshu@extroverts.app"
                  className="text-white/90 underline transition-colors hover:text-white"
                >
                  himanshu@extroverts.app
                </a>{" "}
                at any time to request immediate deletion of your account and
                associated data.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-general text-lg font-semibold text-white">
              6. Security &amp; Reporting
            </h2>
            <p className="font-robert-regular leading-relaxed">
              We use encrypted connections (HTTPS/TLS) and platform
              authentication controls to protect your data. Users can report
              inappropriate behavior or events directly in the app (Weird Vibes
              / Report). While no online service can guarantee 100% security, we
              keep stored personal data intentionally minimal to reduce risk.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-general text-lg font-semibold text-white">
              7. Changes to This Policy
            </h2>
            <p className="font-robert-regular leading-relaxed">
              If we update this Privacy Policy, we will post the revised version
              at{" "}
              <a
                href="https://extroverts.app/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/90 underline transition-colors hover:text-white"
              >
                https://extroverts.app/privacy
              </a>{" "}
              with an updated effective date.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-general text-lg font-semibold text-white">
              8. Contact Us
            </h2>
            <p className="font-robert-regular leading-relaxed">
              If you have any questions or data deletion requests, contact us
              at:
            </p>
            <p className="mt-2 font-robert-regular leading-relaxed">
              Email:{" "}
              <a
                href="mailto:himanshu@extroverts.app"
                className="text-white/90 underline transition-colors hover:text-white"
              >
                himanshu@extroverts.app
              </a>
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;
