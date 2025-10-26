export async function axeAccessibilityReport() {
  if (process.env.NODE_ENV === 'development' && typeof window !== 'undefined') {
    const axe = await require('@axe-core/react')
    const React = require('react')
    const ReactDom = require('react-dom')

    axe(React, ReactDom, 1000) 
  }
} 