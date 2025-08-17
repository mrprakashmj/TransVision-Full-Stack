'use client';

import { useRouter } from 'next/navigation';
import { type ComponentProps, useTransition } from 'react';

export default function NextLink(props: ComponentProps<'a'>) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <a
      {...props}
      onClick={(e) => {
        e.preventDefault();
        startTransition(() => {
          router.push(e.currentTarget.href);
        });
      }}
    />
  );
}
