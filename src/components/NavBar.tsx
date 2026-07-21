import React from 'react';
import StaggeredMenu from './StaggeredMenu';
import { siteConfig } from '../config';

const menuItems = [
  { label: 'Início', ariaLabel: 'Página inicial', link: '#' },
  { label: 'Sobre', ariaLabel: 'Sobre mim', link: '#about' },
  { label: 'Serviços', ariaLabel: 'Meus serviços', link: '#services' },
  { label: 'Portfólio', ariaLabel: 'Meu portfólio', link: '#portfolio' },
  { label: 'Contato', ariaLabel: 'Entrar em contato', link: '#contact' }
];

const socialItems = [
  { label: 'Instagram', link: siteConfig.socials.instagram },
  { label: 'Behance', link: siteConfig.socials.behance },
  { label: 'Pinterest', link: siteConfig.socials.pinterest }
];

export default function NavBar() {
  return (
    <StaggeredMenu
      isFixed={true}
      position="right"
      items={menuItems}
      socialItems={socialItems}
      displaySocials={true}
      displayItemNumbering={true}
      changeMenuColorOnOpen={false}
      menuButtonColor="var(--color-ink)"
      openMenuButtonColor="var(--color-ink)"
      colors={['var(--color-veridian-primary)', 'var(--color-veridian-light)']}
      accentColor="var(--color-veridian-primary)"
    />
  );
}

