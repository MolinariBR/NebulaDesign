module.exports = {
  theme: {
    extend: {
      colors: {
        surface: {
          page: 'var(--surface-page)',
          panel: 'var(--surface-panel)',
          card: 'var(--surface-card)',
          alt: 'var(--surface-alt)'
        },
        text: {
          primary: 'var(--text-role-primary)',
          secondary: 'var(--text-role-secondary)',
          inverse: 'var(--text-role-inverse)'
        },
        interactive: {
          primary: 'var(--interactive-primary)',
          hover: 'var(--interactive-primary-hover)',
          active: 'var(--interactive-primary-active)',
          accent: 'var(--interactive-accent)'
        },
        status: {
          success: 'var(--color-status-success)',
          warning: 'var(--color-status-warning)',
          error: 'var(--color-status-error)'
        }
      },
      spacing: {
        xs: 'var(--space-inset-xs)',
        sm: 'var(--space-inset-sm)',
        md: 'var(--space-inset-md)',
        lg: 'var(--space-inset-lg)',
        xl: 'var(--space-inset-xl)',
        'section-sm': 'var(--space-section-sm)',
        'section-md': 'var(--space-section-md)',
        'section-lg': 'var(--space-section-lg)'
      },
      borderRadius: {
        sm: 'var(--shape-radius-sm)',
        md: 'var(--shape-radius-md)',
        lg: 'var(--shape-radius-lg)',
        xl: 'var(--shape-radius-xl)',
        pill: 'var(--radius-pill)'
      },
      transitionDuration: {
        fast: 'var(--motion-fast)',
        normal: 'var(--motion-normal)',
        slow: 'var(--motion-slow)'
      },
      transitionTimingFunction: {
        standard: 'var(--motion-ease-standard)',
        enter: 'var(--motion-ease-enter)',
        exit: 'var(--motion-ease-exit)'
      }
    }
  }
};
