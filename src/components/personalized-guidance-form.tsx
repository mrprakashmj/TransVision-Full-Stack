'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import type { PersonalizedGuidanceOutput } from '@/ai/flows/personalized-guidance';
import { getPersonalizedGuidance } from './guidance-actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles, BookCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  situation: z
    .string()
    .min(30, {
      message: 'Please describe your situation in at least 30 characters.',
    })
    .max(2000, {
      message: 'Your description must be 2000 characters or less.',
    }),
});

export default function PersonalizedGuidanceForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PersonalizedGuidanceOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      situation: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const guidanceResult = await getPersonalizedGuidance(values);
      setResult(guidanceResult);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          'Failed to get guidance. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="situation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">Your Situation</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I need help understanding the process for updating my name on legal documents."
                        className="min-h-[120px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      This information is confidential and used solely to
                      provide you with guidance.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Getting Guidance...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Guidance
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {loading && (
        <div className="mt-6 flex items-center justify-center rounded-lg border bg-card p-12 text-card-foreground shadow-sm">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Generating your personalized guidance...</p>
          </div>
        </div>
      )}

      {result && (
        <div className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                <Sparkles className="h-6 w-6 text-primary" />
                Personalized Guidance
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-p:leading-relaxed dark:prose-invert max-w-none">
              <p>{result.guidance}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                <BookCheck className="h-6 w-6 text-primary" />
                Relevant Resources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5">
                {result.relevantResources.map((resource, index) => (
                  <li key={index} className="text-base">{resource}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
