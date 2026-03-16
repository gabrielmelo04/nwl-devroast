import hljs from "highlight.js";
import { ChevronDown } from "lucide-react";
import {
  forwardRef,
  type HTMLAttributes,
  useEffect,
  useMemo,
  useState,
} from "react";
import Editor from "react-simple-code-editor";
import { tv, type VariantProps } from "tailwind-variants";

const SUPPORTED_LANGUAGES = [
  { id: "javascript", name: "JavaScript" },
  { id: "typescript", name: "TypeScript" },
  { id: "python", name: "Python" },
  { id: "rust", name: "Rust" },
  { id: "go", name: "Go" },
  { id: "java", name: "Java" },
  { id: "cpp", name: "C++" },
  { id: "c", name: "C" },
  { id: "csharp", name: "C#" },
  { id: "php", name: "PHP" },
  { id: "ruby", name: "Ruby" },
  { id: "swift", name: "Swift" },
  { id: "kotlin", name: "Kotlin" },
  { id: "sql", name: "SQL" },
  { id: "html", name: "HTML" },
  { id: "css", name: "CSS" },
] as const;

const SUPPORTED_LANGUAGE_IDS = new Set<string>(
  SUPPORTED_LANGUAGES.map((l) => l.id),
);

const codeEditorVariants = tv({
  base: "w-full border border-[#404040] bg-[#171717] overflow-hidden",
  variants: {
    size: {
      default: "",
      sm: "text-sm",
      lg: "text-base",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

const highlightSync = (code: string, lang: string): string => {
  if (lang && lang !== "auto") {
    const language = hljs.getLanguage(lang) ? lang : "javascript";
    try {
      return hljs.highlight(code, { language }).value;
    } catch {
      return code;
    }
  }
  return code;
};

const detectLanguageAsync = (code: string): Promise<string | null> => {
  return new Promise((resolve) => {
    if (!code || code.length < 10) {
      resolve(null);
      return;
    }
    setTimeout(() => {
      const result = hljs.highlightAuto(code);
      resolve(
        result.language && result.language !== "plaintext"
          ? result.language
          : null,
      );
    }, 100);
  });
};

interface CodeEditorBaseProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof codeEditorVariants> {
  value?: string;
  onCodeChange?: (value: string) => void;
  language?: string;
  onLanguageChange?: (language: string) => void;
  placeholder?: string;
  minHeight?: number;
  maxHeight?: number;
  maxLength?: number;
  onExceedLimit?: (exceeded: boolean) => void;
}

const CodeEditorRoot = forwardRef<HTMLDivElement, CodeEditorBaseProps>(
  (
    {
      className,
      size,
      value = "",
      onCodeChange,
      language: controlledLanguage,
      onLanguageChange,
      placeholder = "Paste your code here...",
      minHeight = 200,
      maxHeight = 400,
      maxLength = 5000,
      onExceedLimit,
      ...props
    },
    ref,
  ) => {
    const [code, setCode] = useState(value);
    const [selectedLanguage, setSelectedLanguage] = useState<string | null>(
      null,
    );
    const [detectedLanguage, setDetectedLanguage] = useState<string | null>(
      null,
    );

    const supportedLang =
      detectedLanguage && SUPPORTED_LANGUAGE_IDS.has(detectedLanguage)
        ? detectedLanguage
        : null;
    const displayLanguage =
      controlledLanguage || selectedLanguage || supportedLang || "javascript";

    const lineHeight = 21;
    const codeLines = code.split("\n").length;
    const calculatedHeight = Math.max(codeLines * lineHeight + 24, minHeight);
    const isOverLimit = code.length > maxLength;

    useEffect(() => {
      onExceedLimit?.(isOverLimit);
    }, [isOverLimit, onExceedLimit]);

    useEffect(() => {
      if (code && !controlledLanguage && !selectedLanguage) {
        detectLanguageAsync(code).then((lang) => {
          if (lang && SUPPORTED_LANGUAGE_IDS.has(lang)) {
            setDetectedLanguage(lang);
            onLanguageChange?.(lang);
          }
        });
      }
    }, [code, controlledLanguage, selectedLanguage, onLanguageChange]);

    const highlightedCode = useMemo(
      () => highlightSync(code, displayLanguage),
      [code, displayLanguage],
    );

    const handleChange = (newCode: string) => {
      setCode(newCode);
      onCodeChange?.(newCode);

      if (newCode && !controlledLanguage && !selectedLanguage) {
        detectLanguageAsync(newCode).then((lang) => {
          if (lang && SUPPORTED_LANGUAGE_IDS.has(lang)) {
            setDetectedLanguage(lang);
            onLanguageChange?.(lang);
          }
        });
      }
    };

    const handleLanguageSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newLang = e.target.value;
      if (newLang === "auto") {
        setSelectedLanguage(null);
        setDetectedLanguage(null);
      } else {
        setSelectedLanguage(newLang);
        setDetectedLanguage(null);
      }
      onLanguageChange?.(newLang === "auto" ? "" : newLang);
    };

    const isAutoDetected =
      !controlledLanguage && !selectedLanguage && !!detectedLanguage;
    const languageName =
      SUPPORTED_LANGUAGES.find((l) => l.id === displayLanguage)?.name ||
      displayLanguage;

    return (
      <div
        ref={ref}
        className={codeEditorVariants({ size, className })}
        {...props}
      >
        <div className="flex items-center gap-3 h-10 px-4 border-b border-[#404040]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
          <div className="flex-1" />
          <div className="relative flex items-center gap-1">
            <select
              value={displayLanguage}
              onChange={handleLanguageSelect}
              className="appearance-none bg-transparent text-[12px] text-[#9CA3AF] font-mono outline-none cursor-pointer hover:text-[#F2F3F0] transition-colors pr-5"
            >
              <option value="auto" className="bg-[#171717]">
                Auto-detect
              </option>
              <optgroup label="Languages" className="bg-[#171717]">
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option
                    key={lang.id}
                    value={lang.id}
                    className="bg-[#171717]"
                  >
                    {lang.name}
                  </option>
                ))}
              </optgroup>
            </select>
            <ChevronDown className="w-3 h-3 text-[#6B7280] absolute right-0 pointer-events-none" />
          </div>
          {(isAutoDetected || controlledLanguage || selectedLanguage) && (
            <span className="text-[10px] text-[#6B7280] italic">
              {isAutoDetected ? `Detected: ${languageName}` : languageName}
            </span>
          )}
        </div>

        <div className="flex" style={{ minHeight }}>
          <div className="w-10 py-3 px-2.5 bg-[#171717] border-r border-[#404040] flex flex-col gap-1.5">
            {code.split("\n").map((_: string, i: number) => (
              <span
                key={i}
                className="font-mono text-[13px] text-[#6b7280] text-right"
              >
                {i + 1}
              </span>
            ))}
          </div>

          <div
            className="flex-1 relative overflow-auto"
            style={{ minHeight: calculatedHeight }}
          >
            <Editor
              value={code}
              onValueChange={handleChange}
              highlight={(input) => highlightSync(input, displayLanguage)}
              padding={12}
              className="font-mono text-[13px] leading-relaxed"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                minHeight: calculatedHeight - 40,
                color: "#f2f3f0",
                whiteSpace: "pre",
              }}
              textareaClassName="outline-none"
              preClassName="outline-none"
            />
            {!code && (
              <div className="absolute top-3 left-3 text-[#6b7280] font-mono text-[13px] pointer-events-none">
                {placeholder}
              </div>
            )}
            <div
              className={`absolute bottom-2 right-3 font-mono text-[11px] ${
                isOverLimit ? "text-[#EF4444]" : "text-[#6B7280]"
              }`}
            >
              {code.length} / {maxLength}
            </div>
          </div>
        </div>

        <style>{`
          .hljs {
            background: transparent;
            color: #f2f3f0;
          }
          .hljs-keyword { color: #c678dd; }
          .hljs-string { color: #98c379; }
          .hljs-number { color: #d19a66; }
          .hljs-function { color: #61afef; }
          .hljs-title { color: #61afef; }
          .hljs-params { color: #abb2bf; }
          .hljs-comment { color: #5c6370; font-style: italic; }
          .hljs-built_in { color: #e5c07b; }
          .hljs-class { color: #e5c07b; }
          .hljs-attr { color: #d19a66; }
          .hljs-variable { color: #e06c75; }
          .hljs-property { color: #e06c75; }
          .hljs-tag { color: #e06c75; }
          .hljs-name { color: #e06c75; }
          .hljs-selector-tag { color: #e06c75; }
          .hljs-selector-class { color: #d19a66; }
          .hljs-selector-id { color: #61afef; }
          .hljs-attribute { color: #d19a66; }
        `}</style>
      </div>
    );
  },
);

CodeEditorRoot.displayName = "CodeEditorRoot";

export type { CodeEditorBaseProps as CodeEditorProps };
export { CodeEditorRoot, codeEditorVariants, SUPPORTED_LANGUAGES };
