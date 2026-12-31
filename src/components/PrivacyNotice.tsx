import { forwardRef, useImperativeHandle, useRef } from 'react';
import { X } from 'lucide-react';
import { site } from '../content';

export interface PrivacyNoticeHandle {
  open: () => void;
}

/**
 * What the enquiry form does with personal information. Keep this in step with
 * public/api/contact.php if the form's handling ever changes.
 */
const PrivacyNotice = forwardRef<PrivacyNoticeHandle>(function PrivacyNotice(_, ref) {
  const dialog = useRef<HTMLDialogElement>(null);

  useImperativeHandle(ref, () => ({ open: () => dialog.current?.showModal() }), []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="privacy-title"
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      className="m-auto max-h-[85vh] w-[min(40rem,calc(100%-2rem))] overflow-y-auto bg-paper-light p-0 text-ink"
    >
      <div className="p-6 sm:p-10">
        <div className="flex items-start justify-between gap-6">
          <h2 id="privacy-title" className="font-display text-3xl font-semibold tracking-[-0.03em]">
            Privacy notice
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="-mr-2 -mt-1 p-2 text-ink-muted hover:text-ink"
            aria-label="Close privacy notice"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-5 leading-[1.7] text-ink-soft [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-ink">
          <p>
            This notice explains what {site.name} does with the details you send through the enquiry form on this
            website.
          </p>

          <h3>What we collect</h3>
          <p>
            Your name, your business or company name if you give one, your email address, and what you
            tell us about your project.
          </p>

          <h3>Why we collect it</h3>
          <p>
            Only to reply to your enquiry and to talk with you about your project. We don't add you to mailing lists,
            and we don't sell or share your details with anyone for marketing.
          </p>

          <h3>How it is handled</h3>
          <p>
            Your enquiry is sent by email to the {site.name} team inbox. This website does not keep your message in a
            database. We send you one short email to confirm we received your enquiry.
          </p>
          <p>
            To protect the form from spam and abuse, the website briefly keeps scrambled (hashed) records, not your
            message: one of your connection's IP address for up to an hour, and one of your email address for up to a
            day. If a verification check appears on the form, it is provided by Cloudflare.
          </p>

          <h3>Your choices</h3>
          <p>
            You can ask us at any time to see, correct or delete the details you sent. Just reply to our email or
            mention it when we speak, and we will act on it.
          </p>
        </div>
      </div>
    </dialog>
  );
});

export default PrivacyNotice;
