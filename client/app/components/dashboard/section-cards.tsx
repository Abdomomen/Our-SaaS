'use client';

import { Badge } from '@/app/components/dashboard/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/app/components/dashboard/ui/card';

export default function SectionCard({
  title,
  value,
  growth,
  description,
  footerText,
  icon,
  variant = 'up',
}) {
  const isUp = variant === 'up';

  return (
    <Card className='@container/card'>
      <CardHeader>
        <CardDescription>{title}</CardDescription>

        <CardTitle className='text-2xl font-semibold tabular-nums @[250px]/card:text-3xl'>
          {value}
        </CardTitle>

        <CardAction>
          <Badge variant='outline'>
            {icon}
            {growth}
          </Badge>
        </CardAction>
      </CardHeader>

      <CardFooter className='flex-col items-start gap-1.5 text-sm'>
        <div className='line-clamp-1 flex gap-2 font-medium'>
          {footerText}
          {icon}
        </div>

        <div className='text-muted-foreground'>{description}</div>
      </CardFooter>
    </Card>
  );
}
