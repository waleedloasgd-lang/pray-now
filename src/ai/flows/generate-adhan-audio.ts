'use server';
/**
 * @fileOverview Generates adhan audio using Text-to-Speech.
 *
 * - generateAdhanAudio - A function that generates adhan audio for a given muezzin.
 * - GenerateAdhanAudioInput - The input type for the generateAdhanAudio function.
 * - GenerateAdhanAudioOutput - The return type for the generateAdhanAudio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';
import {googleAI}s from '@genkit-ai/google-genai';

const GenerateAdhanAudioInputSchema = z.object({
  muezzin: z.string().describe('The name of the muezzin.'),
});
export type GenerateAdhanAudioInput = z.infer<typeof GenerateAdhanAudioInputSchema>;

const GenerateAdhanAudioOutputSchema = z.object({
  audioDataUri: z.string().describe('The generated audio as a data URI.'),
});
export type GenerateAdhanAudioOutput = z.infer<
  typeof GenerateAdhanAudioOutputSchema
>;

export async function generateAdhanAudio(
  input: GenerateAdhanAudioInput
): Promise<GenerateAdhanAudioOutput> {
  return generateAdhanAudioFlow(input);
}

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const generateAdhanAudioFlow = ai.defineFlow(
  {
    name: 'generateAdhanAudioFlow',
    inputSchema: GenerateAdhanAudioInputSchema,
    outputSchema: GenerateAdhanAudioOutputSchema,
  },
  async input => {
    // A short snippet of the adhan
    const adhanText = 'الله أكبر، الله أكبر';
    const {media} = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            // NOTE: The voice names are examples and may not match the muezzin names.
            // In a real app, you'd map muezzins to specific voice configurations.
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: adhanText,
    });
    if (!media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const wavBase64 = await toWav(audioBuffer);

    return {
      audioDataUri: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
