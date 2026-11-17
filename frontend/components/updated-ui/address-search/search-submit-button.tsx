import { SearchIcon } from "./search-icon";

type SearchSubmitButtonProps = Readonly<{
  loading: boolean;
}>;

export function SearchSubmitButton({ loading }: SearchSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-label={loading ? "Searching addresses" : "Search address"}
      aria-busy={loading}
      className="grid w-10 shrink-0 place-items-center border-0 bg-transparent text-white transition-colors hover:bg-white/[0.08] focus-visible:bg-white/[0.08] focus-visible:outline-none disabled:cursor-wait disabled:text-[#596362]"
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-[#596362] border-t-white"
        />
      ) : (
        <SearchIcon className="h-5 w-5" />
      )}
    </button>
  );
}
