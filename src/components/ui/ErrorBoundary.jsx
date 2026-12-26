import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    // log to console — dev overlay will also show stack
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 20, margin: 20, background: '#fff0f0', color: '#7a1b1b', borderRadius: 8 }}>
          <h3 style={{ margin: 0 }}>Render error in {this.props.name || 'component'}</h3>
          <pre style={{ whiteSpace: 'pre-wrap', marginTop: 8 }}>{String(this.state.error.message)}</pre>
        </div>
      )
    }
    return this.props.children
  }
}
