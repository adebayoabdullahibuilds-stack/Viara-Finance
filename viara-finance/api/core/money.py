def minor_to_parts(amount_minor, factor=100):
    """Split an integer minor-unit amount into whole units and a zero-padded fraction."""
    if isinstance(amount_minor, bool) or not isinstance(amount_minor, int):
        raise TypeError("Amount must be integer minor units.")
    if factor < 1:
        raise ValueError("Factor must be at least 1.")
    sign = "-" if amount_minor < 0 else ""
    absolute = abs(amount_minor)
    whole, fraction = divmod(absolute, factor)
    width = len(str(factor)) - 1
    return sign, whole, f"{fraction:0{width}d}"
