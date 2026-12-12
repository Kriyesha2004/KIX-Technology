import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function DropdownMenu({ isOpen, items, onSelect }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="dropdown-menu"
          role="menu"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          {items.map((child) => (
            <a
              key={child.href}
              href={child.href}
              role="menuitem"
              className="dropdown-menu__link"
              onClick={onSelect}
            >
              <span>{child.label}</span>
              <ArrowUpRight size={14} opacity={0.5} aria-hidden="true" />
            </a>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
