/**
 * Prefix a path to a file in /public with the deploy base path.
 * next/link handles this automatically, but plain <img>/<video> src and
 * next/image string sources do not.
 */
export const asset = (path: string) =>
    `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
