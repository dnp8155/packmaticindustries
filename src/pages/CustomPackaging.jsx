import { useCallback, useEffect, useState } from 'react';
import StudioHero from '@/components/custom/StudioHero';
import ConfigStudio from '@/components/custom/ConfigStudio';
import BoxStyleExplorer from '@/components/custom/BoxStyleExplorer';
import MaterialLab from '@/components/custom/MaterialLab';
import CustomProcess from '@/components/custom/CustomProcess';
import TechnicalBrief from '@/components/custom/TechnicalBrief';
import StudioCta from '@/components/custom/StudioCta';
import { getCategories } from '@/lib/catalog';
import { useSeo } from '@/lib/settings';

const scrollToId = (id) => {
  const node = document.getElementById(id);
  if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

/**
 * Custom Packaging — the packaging studio. One configuration flows from the
 * hero through the studio and the explorer, and is handed to the existing
 * quotation workflow rather than to a parallel submission path.
 */
export default function CustomPackaging() {
  const [categories, setCategories] = useState([]);
  const [seed, setSeed] = useState(null);

  useSeo({
    title: 'Custom Packaging Studio — Box Construction, Material & Print',
    description:
      'Configure your packaging structure, dimensions, material, printing and finishing, then send the brief for a tailored quotation.',
    canonicalPath: '/custom-packaging',
  });

  useEffect(() => {
    let alive = true;
    getCategories()
      .then((rows) => {
        if (alive) setCategories(rows || []);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // A selection in the explorer or the lab carries into the studio and brings
  // the buyer to it.
  const seedStudio = useCallback((patch) => {
    setSeed({ patch, n: Date.now() });
    scrollToId('config-studio');
  }, []);

  const openStudio = useCallback(() => scrollToId('config-studio'), []);

  return (
    <>
      <StudioHero onStart={openStudio} onExplore={() => scrollToId('box-styles')} />
      <ConfigStudio categories={categories} seed={seed} />
      <BoxStyleExplorer onSelect={seedStudio} />
      <MaterialLab onSelect={seedStudio} />
      <CustomProcess />
      <TechnicalBrief onStart={openStudio} />
      <StudioCta onStart={openStudio} />
    </>
  );
}