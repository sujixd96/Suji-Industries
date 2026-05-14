
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

function GlassCard({ 
  children, 
  className, 
  hover = true, 
  glow = false,
  onClick,
  delay = 0,
  ...props 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      onClick={onClick}
      className={cn(
        'glass-effect rounded-2xl p-6 transition-all duration-300',
        hover && 'glass-hover cursor-pointer',
        glow && 'glow-hover',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default GlassCard;
