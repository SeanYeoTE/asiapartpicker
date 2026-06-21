import { Suspense } from 'react';
import PartSelector from '@/views/PartSelector';

export default function PartSelectorPage() {
  return (
    <Suspense>
      <PartSelector />
    </Suspense>
  );
}
