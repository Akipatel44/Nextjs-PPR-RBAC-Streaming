type CodeBlockProps = {
  code: string;
  caption?: string;
};

export function CodeBlock({ code, caption }: CodeBlockProps) {
  return (
    <div className="space-y-2">
      {caption ? (
        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
          {caption}
        </p>
      ) : null}
      <pre className="overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-950 p-4 text-xs text-zinc-50 dark:border-zinc-800">
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}
