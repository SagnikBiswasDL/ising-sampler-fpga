import sys
from pathlib import Path
from pdfminer.high_level import extract_text


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: python extract_pdf_text.py <input.pdf> [output.txt]")
        sys.exit(1)

    input_path = Path(sys.argv[1])
    if not input_path.exists():
        print(f"Input file not found: {input_path}")
        sys.exit(1)

    output_path = (
        Path(sys.argv[2]) if len(sys.argv) > 2 else input_path.with_suffix(".txt")
    )

    text = extract_text(str(input_path))
    output_path.write_text(text, encoding="utf-8")
    print(f"Wrote: {output_path}")


if __name__ == "__main__":
    main()





