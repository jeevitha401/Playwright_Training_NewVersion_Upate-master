import { test, expect } from '@playwright/test';
import fs from 'fs';

const pdfParse = require('pdf-parse');

test('Read PDF and verify content', async () => {

    // Read PDF file
    const pdfBuffer = fs.readFileSync(
        './tests/TestData/Downloads/sample.pdf'
    );

    // Parse PDF
    const pdf = await pdfParse(pdfBuffer);

    // Extract PDF text
    const pdfText = pdf.text;

    console.log(pdfText);

    // Verify PDF page count
    expect(pdf.numpages).toBe(3);

    // Verify PDF content
    expect(pdfText).toContain('Sample PDF');

    expect(pdfText).toContain(
        'Created for testing PDFObject'
    );

    expect(pdfText).toContain(
        'This PDF is three pages long'
    );

    expect(pdfText).toContain(
        'Lorem ipsum dolor sit amet'
    );

    expect(pdfText).toContain(
        'Integer nec odio'
    );

    expect(pdfText).toContain(
        'Praesent libero'
    );

});