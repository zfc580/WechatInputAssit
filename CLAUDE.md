# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **WeChat Input Method Name Learning Tool** - a client-side web application that helps users train their WeChat input method to learn Chinese names by systematically copying contact names to the clipboard. The tool processes CSV, TXT, or VCF files containing contact information, automatically extracts Chinese names, and copies them one by one at configurable intervals.

## Architecture

### Core Components

- **index.html**: Single-page application structure with upload area, contact list display, control panel, and progress tracking
- **script.js**: Main application logic implemented as a `NameLearningTool` class with these key responsibilities:
  - File upload handling (drag & drop + click)
  - CSV/TXT/VCF parsing with automatic format detection
  - Chinese name extraction and validation using comprehensive surname database
  - VCard (vCard) format parsing for mobile contact exports
  - Clipboard operations with fallback support
  - Async copy scheduling with pause/resume/reset controls
  - Real-time progress tracking and UI updates
- **styles.css**: Modern responsive design with glass morphism effects, gradient backgrounds, and mobile-friendly layouts

### Application Flow

1. **File Upload**: Users upload CSV/TXT/VCF files via drag-drop or click
2. **Parsing**: Automatically detects format and extracts names:
   - CSV: First column as names
   - TXT: One name per line
   - VCF: VCard format from mobile contacts, extracts FN (Formatted Name) and N (Name) fields
3. **Chinese Name Validation**: Filters and extracts only valid Chinese names using comprehensive surname database
4. **Display**: Shows contact preview (first 20 items) with processing status indicators
5. **Configuration**: User adjusts copy interval (100-1000ms) via slider
6. **Execution**: Sequential copying with real-time progress updates
7. **Status**: Provides feedback messages for success/errors/warnings

### Key Technical Details

- **No Build Process**: Pure HTML/CSS/JavaScript - can be opened directly in browser
- **Browser Compatibility**: Uses modern Clipboard API with `document.execCommand` fallback
- **Async Processing**: Non-blocking UI during copy operations
- **Responsive Design**: Mobile and desktop optimized layouts
- **State Management**: Centralized state in `NameLearningTool` class

## File Input Formats

### CSV Format
```csv
姓名,电话,地址
张三,13812345678,北京市
李四,13987654321,上海市
```
- Extracts first column as names
- Handles quoted/unquoted fields
- Ignores empty lines

### TXT Format
```text
张三
李四
王五
```
- One name per line
- Trims whitespace
- Skips empty lines

### VCF (vCard) Format
```vcf
BEGIN:VCARD
VERSION:3.0
FN:张三
N:张;三;;;
TEL;TYPE=CELL:13812345678
EMAIL:zhangsan@example.com
END:VCARD
```
- Parses VCard format from mobile contact exports
- Extracts names from FN (Formatted Name) and N (Name) fields
- Supports mixed-language contacts and emojis
- Automatically filters for valid Chinese names only
- Handles both single-character and double-character surnames

### Chinese Name Validation
The tool includes comprehensive Chinese name validation:

**Supported Surnames**:
- Single-character: 王, 李, 张, 刘, 陈, etc. (100+ common surnames)
- Double-character: 欧阳, 司马, 上官, 东方, 诸葛, etc.

**Validation Rules**:
- Length: 2-6 characters
- Contains only Chinese characters
- Matches surname database
- Supports complex compound surnames

## Testing

Test files included:
- `sample_contacts.csv`: 10 sample contacts in CSV format
- `sample_contacts.txt`: 12 sample contacts in TXT format
- `sample_contacts.vcf`: Basic VCF file with mixed Chinese/English names
- `complex_contacts.vcf`: Advanced VCF file with emojis, mixed names, and special characters

To test functionality:
1. Open `index.html` in a web browser
2. Upload sample file (CSV/TXT/VCF)
3. Verify contact list displays correctly with only Chinese names
4. For VCF files, test both basic and complex samples to verify Chinese name extraction
5. Start copying process
6. Check clipboard contains names sequentially
7. Verify progress updates work correctly

**VCF Testing Specifics**:
- Test with `sample_contacts.vcf` - should extract 7 Chinese names (张三, 李四, 王五, 欧阳娜娜, 赵六, 司马光, 钱七)
- Test with `complex_contacts.vcf` - should handle emojis and mixed-language names, extracting only valid Chinese names
- Verify English-only contacts are filtered out automatically

## Browser Requirements

- Modern browsers with Clipboard API support (Chrome 66+, Edge 79+, Firefox 63+)
- Fallback support for older browsers using `document.execCommand`
- JavaScript ES6+ support required

## Important Notes

- This is a **defensive security tool** designed only for input method training
- No server-side processing or data transmission
- All processing happens locally in the browser
- Clipboard operations require user interaction security model compliance
- Tool assumes WeChat Input Method is actively running on the system