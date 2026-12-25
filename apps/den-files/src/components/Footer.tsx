import React from 'react';
import ThemeSwitch from './ThemeSwitch';
import { NAV } from './Header';

export const Footer: React.FC<{ onOpenAbout: () => void }> = ({ onOpenAbout }) => (
  <footer className="df-foot">
    <div>
      <img src="/assets/logo-256.png" width={56} height={70} alt="Whit’s Den fox and W logo" loading="lazy" />
      <p className="df-foot-name">The Den Files</p>
      <p>Stories, recipes and traditions from Whit’s Den, tucked away in the Blue Ridge backcountry of North Georgia.</p>
      <nav aria-label="Den Files pages">
        {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        <button type="button" onClick={onOpenAbout}>About Papa Whit</button>
        <a href="/terms-of-use/">Terms of Use</a>
        <a href="/privacy-policy/">Privacy Policy</a>
      </nav>
      <ThemeSwitch />
      <p className="df-fine">
        The Den Files is a work of family fiction and fun. The people, places and stories are imagined. The recipes and tips are shared in good faith for general information and are not professional advice. Cooking, tools, fire, outdoor activities and trips carry real risks, so use your own judgment, follow food-safety and allergy precautions, supervise children, and take any activity at your own risk. See the <a href="/terms-of-use/">Terms of Use</a>.
      </p>
      <p className="df-fine">© {new Date().getFullYear()} Whit’s Den. All rights reserved.</p>
    </div>
  </footer>
);
