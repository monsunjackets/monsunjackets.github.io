// Site-wide settings (plan 0002, M5a). Keep this file free of imports: src/lib/csp.ts imports it, and the CI
// verify job runs that with plain Node and no node_modules. Values that are not set yet are null, and every component that reads
// them renders a safe "not yet" state: no consent bar and no GA4 without ga4Id, no form without form.

export interface FormConfig {
  /** 'post' submits the on-site form to Google Forms; 'link' only links to the Form. */
  mode: 'post' | 'link';
  /** formResponse URL (mode 'post') or the public Form URL (mode 'link'). */
  action: string;
  /** Google Form field ids, e.g. 'entry.123456'. */
  entries: { email: string; consent: string; source: string };
  /** The exact text of the single consent checkbox option. */
  consentValue: string;
}

export interface SiteConfig {
  url: string;
  ga4Id: string | null;
  form: FormConfig | null;
  contactEmail: string | null;
  /** Search Console HTML-tag verification token (the meta tag's content value). */
  gscVerification: string | null;
  /** Public profile URLs of the brand accounts, in display order. */
  social: { name: string; url: string }[];
  launchList: { deleteBy: string };
}

export const site: SiteConfig = {
  url: 'https://monsunjackets.github.io',
  ga4Id: 'G-JX3JCF15NN',
  form: {
    mode: 'post',
    action: 'https://docs.google.com/forms/d/e/1FAIpQLSeuLUXwVrNAhn_Wm3hEvJmuVyCf5JeZv18mEe2ehifkkbo0wg/formResponse',
    entries: { email: 'entry.950492237', consent: 'entry.908775132', source: 'entry.266084883' },
    consentValue: 'Zgadzam się, by zespół MONSUN wysłał mi jeden e-mail o starcie marki albo o zakończeniu projektu.',
  },
  contactEmail: 'wearmonsun@gmail.com',
  gscVerification: 'xh7XKbFLxt69IFyCCULssCgiqKxushpZmv4aVj7ABzg',
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/monsunwear/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@monsun.wear' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597197557031' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/monsun-wear-975501456/' },
    { name: 'Pinterest', url: 'https://pl.pinterest.com/monsunwear/' },
    { name: 'Reddit', url: 'https://www.reddit.com/user/wearmonsun/' },
  ],
  launchList: { deleteBy: '2027-02-28' },
};
