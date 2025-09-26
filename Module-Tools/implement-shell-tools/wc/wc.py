#!/usr/bin/env python3

# import sys
# import os

# def count_file(file_path):
#     try:
#         with open(file_path, 'r', encoding='utf-8') as f:
#             content = f.read()
#         lines = content.count('\n')
#         words = len(content.split())
#         bytes_count = os.path.getsize(file_path)
#         return lines, words, bytes_count
#     except FileNotFoundError:
#         print(f"wc: {file_path}: No such file", file=sys.stderr)
#         return None

# def format_output(lines, words, bytes_count, filename):
#     return f"{lines:>7}{words:>8}{bytes_count:>8} {filename}"

# def main():
#     files = sys.argv[1:]

#     if not files:
#         print("Usage: wc FILE...", file=sys.stderr)
#         sys.exit(1)

#     total = [0, 0, 0]

#     for file_path in files:
#         result = count_file(file_path)
#         if result:
#             lines, words, bytes_count = result
#             total[0] += lines
#             total[1] += words
#             total[2] += bytes_count
#             print(format_output(lines, words, bytes_count, file_path))

#     if len(files) > 1:
#         print(format_output(*total, 'total'))

# if __name__ == '__main__':
#     main()

# --------------------------------------------------------------------------------------------

import sys
import argparse
import os

def count_file(file, count_lines, count_words, count_bytes, count_chars):
    try:
        with open(file, 'r', encoding='utf-8') as f:
            contents = f.read()
    except UnicodeDecodeError:
        with open(file, 'rb') as f:
            contents = f.read()
        if count_bytes:
            byte_count = len(contents)
            return (0, 0, byte_count, 0)
        return (0, 0, 0, 0)

    lines = contents.splitlines()
    words = contents.split()
    chars = len(contents)
    bytes_count = os.path.getsize(file)

    return (
        len(lines) if count_lines else 0,
        len(words) if count_words else 0,
        bytes_count if count_bytes else 0,
        chars if count_chars else 0,
    )

def main():
    parser = argparse.ArgumentParser(description="Python version of wc.")
    parser.add_argument('files', metavar='FILE', nargs='+', help='Input file(s)')
    parser.add_argument('-l', action='store_true', help='Print the newline counts')
    parser.add_argument('-w', action='store_true', help='Print the word counts')
    parser.add_argument('-c', action='store_true', help='Print the byte counts')
    parser.add_argument('-m', action='store_true', help='Print the character counts')

    args = parser.parse_args()

    # If no flags are specified, default to -lwc like Unix wc
    if not any([args.l, args.w, args.c, args.m]):
        args.l = args.w = args.c = True

    total = [0, 0, 0, 0]  # total lines, words, bytes, chars

    for file in args.files:
        try:
            counts = count_file(file, args.l, args.w, args.c, args.m)
            total = [sum(x) for x in zip(total, counts)]
            output = []
            if args.l:
                output.append(str(counts[0]))
            if args.w:
                output.append(str(counts[1]))
            if args.c:
                output.append(str(counts[2]))
            if args.m:
                output.append(str(counts[3]))
            output.append(file)
            print('\t'.join(output))
        except FileNotFoundError:
            print(f"wc: {file}: No such file", file=sys.stderr)

    # More than one file? Show total
    if len(args.files) > 1:
        output = []
        if args.l:
            output.append(str(total[0]))
        if args.w:
            output.append(str(total[1]))
        if args.c:
            output.append(str(total[2]))
        if args.m:
            output.append(str(total[3]))
        output.append("total")
        print('\t'.join(output))

if __name__ == "__main__":
    main()
