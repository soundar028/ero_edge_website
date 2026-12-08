import { PageHero } from '../components/Blocks.jsx';
import Illustration from '../components/Illustrations.jsx';
import usePageMeta from '../components/usePageMeta.js';

export default function Privacy() {
  usePageMeta(
    'Privacy Policy | Ero Edge Technologies',
    'Privacy policy, disclaimer and linking policy for the Ero Edge Technologies website.',
  );

  return (
    <>
      <PageHero art="privacy" title="Privacy policy" intro="How we handle information on this website, what we are responsible for, and how you may link to us." />
      <section className="section section-tint">
        <div className="wrap legal-sections">
          <article className="legal-block">
            <Illustration name="Disclaimer" />
            <div>
              <h2>Disclaimer</h2>
              <p>
            This website and its contents are owned, updated and maintained by Ero Edge Technologies Private Limited,
            India (“Ero Edge”) and are provided for general information.
          </p>
          <p>
            While every effort has been made to keep the content accurate and current, it should not be construed as a
            statement of law or used for legal purposes. Ero Edge accepts no responsibility for the accuracy,
            completeness or usefulness of the contents.
          </p>
            </div>
          </article>
          <article className="legal-block">
            <Illustration name="Privacy policy" />
            <div>
              <h2>Privacy policy</h2>
              <p>
            This website does not automatically capture personal information such as your name, phone number or email
            address that would identify you individually. If we ask you to provide personal information, we will tell
            you why it is being collected and take adequate security measures to protect it.
          </p>
          <p>
            We do not sell or share personally identifiable information submitted on this website with any third party.
            Information you provide is protected from loss, misuse, unauthorised access or disclosure, alteration and
            destruction.
          </p>
            </div>
          </article>
          <article className="legal-block">
            <Illustration name="Linking policy" />
            <div>
              <h2>Linking policy</h2>
              <p>
            Links to other websites are provided for your convenience. Ero Edge is not responsible for the content or
            reliability of linked websites and does not necessarily endorse the views expressed in them. We cannot
            guarantee that these links will always work.
          </p>
          <p>
            You may link directly to information on this website without prior permission, though we appreciate being
            told about such links. Our pages may not be loaded into frames on other sites.
          </p>
            </div>
          </article>
          <article className="legal-block">
            <Illustration name="Copyrights and trademarks" />
            <div>
              <h2>Copyrights and trademarks</h2>
              <p>
            Any copyrights, trademarks, logos, service marks or similar rights mentioned on this website are the
            property of their respective owners. Their use here does not imply that you may use them for any other
            purpose. Some materials belong to our clients and may not be copied or altered.
          </p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
