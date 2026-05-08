# api/app/utils.py

def apply_output_options(text: str, special_chars: str, case: str) -> str:
    # 1. Handle special characters
    if special_chars == "strip_keep_spaces":
        text = "".join(char for char in text if char.isalnum() or char.isspace())
    elif special_chars == "strip_all":
        text = "".join(char for char in text if char.isalnum())
    # "keep" is default, no action needed

    # 2. Handle case
    if case == "upper":
        text = text.upper()
    elif case == "lower":
        text = text.lower()
    # "preserve" is default, no action needed

    return text
