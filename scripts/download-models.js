const fs = require('fs')
const https = require('https')
const path = require('path')

const MODEL_BASE_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/'

const models = [
  // Core detection models
  'tiny_face_detector_model-weights_manifest.json',
  'tiny_face_detector_model-shard1',
  'face_landmark_68_model-weights_manifest.json', 
  'face_landmark_68_model-shard1',
  
  // Enhanced models for better accuracy
  'face_recognition_model-weights_manifest.json',
  'face_recognition_model-shard1',
  'face_recognition_model-shard2',
  'face_expression_model-weights_manifest.json',
  'face_expression_model-shard1'
]

const downloadFile = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest)
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`))
        return
      }
      
      response.pipe(file)
      file.on('finish', () => {
        file.close()
        console.log(`✅ Downloaded: ${path.basename(dest)}`)
        resolve()
      })
    }).on('error', (err) => {
      fs.unlink(dest, () => {}) // Delete the file on error
      reject(err)
    })
  })
}

async function downloadModels() {
  const modelsDir = path.join(__dirname, '..', 'public', 'models')
  
  // Create models directory if it doesn't exist
  if (!fs.existsSync(modelsDir)) {
    fs.mkdirSync(modelsDir, { recursive: true })
  }

  console.log('🤖 Downloading enhanced face-api.js models...')
  console.log('📥 This includes face recognition and expression detection models')
  
  for (const model of models) {
    const url = MODEL_BASE_URL + model
    const dest = path.join(modelsDir, model)
    
    // Skip if file already exists
    if (fs.existsSync(dest)) {
      console.log(`⏩ Skipped (exists): ${model}`)
      continue
    }
    
    try {
      await downloadFile(url, dest)
    } catch (error) {
      console.error(`❌ Failed to download ${model}:`, error.message)
      console.log(`⚠️ Continuing with other models...`)
    }
  }
  
  console.log('🎉 Enhanced model download completed!')
  console.log('🚀 Your face detection system now supports:')
  console.log('   • High-accuracy face detection')
  console.log('   • 68-point facial landmarks')
  console.log('   • Face recognition capabilities')
  console.log('   • Expression detection (happy, sad, angry, etc.)')
  console.log('   • Enhanced drowsiness detection')
}

downloadModels().catch(console.error)