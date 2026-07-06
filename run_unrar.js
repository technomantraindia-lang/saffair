
    const fs = require('fs');
    const path = require('path');
    const { createExtractorFromFile } = require('node-unrar-js');
    
    async function extract() {
      try {
        const extractor = await createExtractorFromFile({
          filepath: "c:\\Users\\Technomantra\\OneDrive\\Desktop\\Saffair Website\\Saffair Final Logo.rar",
          targetPath: "c:\\Users\\Technomantra\\OneDrive\\Desktop\\Saffair Website\\logo-extract"
        });
        const { files } = extractor.extract();
        for (const file of files) {
          console.log('Extracted:', file.fileHeader.name);
        }
      } catch (err) {
        console.error('Extraction error:', err);
      }
    }
    extract();
  