"""Generate Monthly Attendance Approval Format Excel sheet."""

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, Side
from openpyxl.utils import get_column_letter

COMPANY_NAME = "Magadh security services"
TITLE = "MONTHLY ATTENDANCE APPROVAL FORMAT"

# Column layout (1-indexed)
COL_SL = 1
COL_ID = 2
COL_RANK = 3
COL_NAME = 4
COL_DAY_START = 5  # days 1-31
COL_DAY_END = 35
SHIFT_COLS = ["A", "B", "C", "G", "S", "E.O", "S.S", "R", "S.O", "L", "D"]
COL_SHIFT_START = 36
COL_TOTAL = COL_SHIFT_START + len(SHIFT_COLS)
LAST_COL = COL_TOTAL

DATA_ROWS = 25  # employee rows

thin = Side(style="thin", color="000000")
border = Border(left=thin, right=thin, top=thin, bottom=thin)
center = Alignment(horizontal="center", vertical="center", wrap_text=True)
left = Alignment(horizontal="left", vertical="center", wrap_text=True)


def style_range(ws, row, col_start, col_end, font=None, alignment=None, apply_border=True):
    for c in range(col_start, col_end + 1):
        cell = ws.cell(row=row, column=c)
        if font:
            cell.font = font
        if alignment:
            cell.alignment = alignment
        if apply_border:
            cell.border = border


def main():
    wb = Workbook()
    ws = wb.active
    ws.title = "Attendance"

    # Landscape, fit to page
    ws.page_setup.orientation = "landscape"
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0

    # Column widths
    ws.column_dimensions["A"].width = 4
    ws.column_dimensions["B"].width = 7
    ws.column_dimensions["C"].width = 8
    ws.column_dimensions["D"].width = 22
    for i in range(COL_DAY_START, COL_DAY_END + 1):
        ws.column_dimensions[get_column_letter(i)].width = 2.2
    for i in range(COL_SHIFT_START, COL_TOTAL + 1):
        ws.column_dimensions[get_column_letter(i)].width = 3.5
    ws.column_dimensions[get_column_letter(COL_TOTAL)].width = 5

    row = 1

    # Company name (top left, spans a few cols)
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=6)
    c = ws.cell(row=row, column=1, value=COMPANY_NAME)
    c.font = Font(bold=True, size=12)
    c.alignment = left

    # Title centered across table width
    ws.merge_cells(start_row=row, start_column=7, end_row=row, end_column=LAST_COL)
    c = ws.cell(row=row, column=7, value=TITLE)
    c.font = Font(bold=True, size=14)
    c.alignment = center

    row += 1

    # UNIT NAME
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=3)
    ws.cell(row=row, column=1, value="UNIT NAME :").font = Font(bold=True)
    ws.cell(row=row, column=1).alignment = left
    ws.merge_cells(start_row=row, start_column=4, end_row=row, end_column=LAST_COL)
    ws.cell(row=row, column=4, value="").border = Border(bottom=thin)

    row += 1

    # BILLING ADDRESS
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=3)
    ws.cell(row=row, column=1, value="BILLING ADDRESS :").font = Font(bold=True)
    ws.cell(row=row, column=1).alignment = left
    ws.merge_cells(start_row=row, start_column=4, end_row=row, end_column=LAST_COL)
    ws.cell(row=row, column=4, value="").border = Border(bottom=thin)

    row += 1

    # Period
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=3)
    ws.cell(row=row, column=1, value="For the Period From :").font = Font(bold=True)
    ws.cell(row=row, column=1).alignment = left
    ws.cell(row=row, column=4, value="").border = Border(bottom=thin)
    ws.cell(row=row, column=5, value="to").alignment = center
    ws.merge_cells(start_row=row, start_column=6, end_row=row, end_column=8)
    ws.cell(row=row, column=6, value="").border = Border(bottom=thin)

    row += 1  # blank spacer

    header_row = row

    # Main header row 1: employee cols + day numbers + shift group label area
    headers_left = [
        (COL_SL, "Sl No."),
        (COL_ID, "ID No."),
        (COL_RANK, "RANK"),
        (COL_NAME, "NAME OF THE EMPLOYEE"),
    ]
    for col, text in headers_left:
        ws.cell(row=header_row, column=col, value=text)

    for day in range(1, 32):
        col = COL_DAY_START + day - 1
        ws.cell(row=header_row, column=col, value=day)

    for idx, label in enumerate(SHIFT_COLS):
        ws.cell(row=header_row, column=COL_SHIFT_START + idx, value=label)

    ws.cell(row=header_row, column=COL_TOTAL, value="TOTAL")

    header_font = Font(bold=True, size=8)
    style_range(ws, header_row, 1, LAST_COL, font=header_font, alignment=center)
    ws.row_dimensions[header_row].height = 28

    row += 1

    # Data rows
    for i in range(DATA_ROWS):
        ws.cell(row=row, column=COL_SL, value=i + 1)
        for col in range(1, LAST_COL + 1):
            ws.cell(row=row, column=col).border = border
            ws.cell(row=row, column=col).alignment = center
            ws.cell(row=row, column=col).font = Font(size=8)
        ws.cell(row=row, column=COL_NAME).alignment = left
        ws.row_dimensions[row].height = 14
        row += 1

    data_end = row - 1

    # Borders on header (re-apply after data loop)
    style_range(ws, header_row, 1, LAST_COL, font=header_font, alignment=center)

    row += 1

    # Footer signatures
    footer_row = row
    ws.merge_cells(start_row=footer_row, start_column=COL_SL, end_row=footer_row, end_column=COL_RANK)
    ws.cell(row=footer_row, column=COL_SL, value="IN CHARGE").font = Font(bold=True, size=9)
    ws.cell(row=footer_row, column=COL_SL).alignment = center

    ws.merge_cells(
        start_row=footer_row, start_column=COL_NAME, end_row=footer_row, end_column=COL_DAY_START + 10
    )
    ws.cell(row=footer_row, column=COL_NAME, value="VERIFIED BY").font = Font(bold=True, size=9)
    ws.cell(row=footer_row, column=COL_NAME).alignment = center

    confirm_start = COL_DAY_START + 12
    ws.merge_cells(
        start_row=footer_row, start_column=confirm_start, end_row=footer_row, end_column=COL_SHIFT_START + 4
    )
    ws.cell(row=footer_row, column=confirm_start, value="TOTAL SHIFT VERIFIED & CONFIRMED").font = Font(
        bold=True, size=8
    )
    ws.cell(row=footer_row, column=confirm_start).alignment = center

    row += 2
    sig_row = row
    ws.merge_cells(start_row=sig_row, start_column=COL_SL, end_row=sig_row, end_column=COL_RANK)
    ws.cell(row=sig_row, column=COL_SL, value="").border = Border(bottom=thin)

    ws.merge_cells(start_row=sig_row, start_column=COL_NAME, end_row=sig_row, end_column=COL_DAY_START + 10)
    ws.cell(row=sig_row, column=COL_NAME, value="").border = Border(bottom=thin)

    ws.merge_cells(
        start_row=sig_row, start_column=confirm_start, end_row=sig_row, end_column=COL_SHIFT_START + 4
    )
    ws.cell(row=sig_row, column=confirm_start, value="").border = Border(bottom=thin)

    row += 1
    ws.merge_cells(
        start_row=row, start_column=confirm_start, end_row=row, end_column=COL_SHIFT_START + 4
    )
    ws.cell(row=row, column=confirm_start, value="SIGNATURE OF CUSTOMER / AUTHORISED SIGN").font = Font(
        bold=True, size=8
    )
    ws.cell(row=row, column=confirm_start).alignment = center

    # ABSTRACT box (right side, below shift columns)
    abstract_col = COL_SHIFT_START + 6
    abstract_row = footer_row
    ws.merge_cells(
        start_row=abstract_row, start_column=abstract_col, end_row=abstract_row, end_column=LAST_COL
    )
    ws.cell(row=abstract_row, column=abstract_col, value="ABSTRACT").font = Font(bold=True, size=9)
    ws.cell(row=abstract_row, column=abstract_col).alignment = center
    ws.cell(row=abstract_row, column=abstract_col).border = border

    for ar in range(abstract_row + 1, abstract_row + 4):
        for ac in range(abstract_col, LAST_COL + 1):
            cell = ws.cell(row=ar, column=ac)
            cell.border = border
            cell.alignment = center

    out_path = "/workspace/Magadh_Monthly_Attendance_Approval_Format.xlsx"
    wb.save(out_path)
    print(f"Created: {out_path}")


if __name__ == "__main__":
    main()
