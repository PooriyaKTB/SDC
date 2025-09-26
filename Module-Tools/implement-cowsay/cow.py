import argparse
import cowsay

def main():
    parser = argparse.ArgumentParser(description="Make animals say things")
    parser.add_argument(
       "--animal",
       choices=cowsay.char_names,
       help="The animal to be saying things."
    )
    parser.add_argument(
      "message",
       nargs="+",
       help="The message to say."
    )
    args = parser.parse_args()

    message = " ".join(args.message)
    if args.animal:
       getattr(cowsay, args.animal)(message)
    else:
       cowsay.cow(message)

if __name__ == "__main__":
    main()