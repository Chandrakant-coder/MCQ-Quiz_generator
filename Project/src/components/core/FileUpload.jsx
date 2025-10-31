import React, { useState } from 'react'
import { Upload, FileText, CheckCircle, Loader2 } from 'lucide-react'

function FileUpload({ onFileUpload, isProcessing }) {
    const [uploadedFile, setUploadedFile] = useState(null)
    const [uploadError, setUploadError] = useState(null)

    const handleFileChange = (event) => {
        const file = event.target.files[0]
        if (file) {
            // Check file type
            const isValidType = file.type === 'application/pdf' ||
                file.type === 'application/vnd.openxmlformats-officedocument.presentationml.presentation' ||
                file.type === 'application/vnd.ms-powerpoint'

            if (!isValidType) {
                setUploadError('Please upload only PPT or PDF files.')
                return
            }

            // Check file size (50MB limit)
            if (file.size > 50 * 1024 * 1024) {
                setUploadError('File size must be less than 50MB.')
                return
            }

            setUploadError(null)
            setUploadedFile(file)
            onFileUpload(file)
        }
    }

    const getFileIcon = (file) => {
        if (file.type === 'application/pdf') {
            return <FileText className="w-8 h-8 text-red-500" />
        }
        return <FileText className="w-8 h-8 text-orange-500" />
    }

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes'
        const k = 1024
        const sizes = ['Bytes', 'KB', 'MB', 'GB']
        const i = Math.floor(Math.log(bytes) / Math.log(k))
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload Study Material</h2>
                <p className="text-gray-600">Upload your PPT or PDF files to get started with exam preparation</p>
            </div>

            {!uploadedFile ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 hover:bg-gray-50 transition-all duration-200">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />

                    <div className="mb-4">
                        <p className="text-gray-600 mb-2">
                            Click the button below to select your file
                        </p>
                        <p className="text-sm text-gray-500">
                            Supports PPT, PPTX, and PDF files (max 50MB)
                        </p>
                    </div>

                    <label className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer inline-block">
                        <input
                            type="file"
                            accept=".pdf,.ppt,.pptx"
                            onChange={handleFileChange}
                            className="hidden"
                        />
                        Choose File
                    </label>
                </div>
            ) : (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                        <CheckCircle className="w-6 h-6 text-green-500" />
                        <div className="flex-1">
                            <div className="flex items-center space-x-3">
                                {getFileIcon(uploadedFile)}
                                <div>
                                    <p className="font-medium text-gray-900">{uploadedFile.name}</p>
                                    <p className="text-sm text-gray-500">
                                        {formatFileSize(uploadedFile.size)} • {uploadedFile.type === 'application/pdf' ? 'PDF' : 'PowerPoint'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {isProcessing && (
                        <div className="mt-4 flex items-center space-x-2 text-blue-600">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span className="text-sm">Processing your file...</span>
                        </div>
                    )}
                </div>
            )}

            {uploadError && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm">{uploadError}</p>
                </div>
            )}

            {uploadedFile && !isProcessing && (
                <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h3 className="font-medium text-blue-900 mb-2">Ready to Study!</h3>
                    <p className="text-sm text-blue-700">
                        Your file has been processed successfully. You can now ask questions or generate practice questions based on the content.
                    </p>
                </div>
            )}
        </div>
    )
}

export default FileUpload
