import { Component } from 'react';
import { refToUrl } from '../lib/reference.js';
import { bookBySlug } from '../data/books.js';

// If anything throws while rendering, show a way back instead of a blank page.
export default class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) { console.error(error); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="crash">
        <p>Something went wrong showing this page.</p>
        <a href={refToUrl({ tool: 'text', book: bookBySlug('mark'), chapter: 1 })} onClick={() => this.setState({ error: null })}>Back to Mark 1</a>
      </div>
    );
  }
}
