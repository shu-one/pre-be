export class PreBeApiClient {
  async getApi(url: string) {
    const csrfToken = this.getCSRFToken();

    return await fetch(url, {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': csrfToken,
      },
    });
  }

  async postApi(url: string, data: object) {
    const csrfToken = this.getCSRFToken();

    return await fetch(url, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': csrfToken,
      },
      body: JSON.stringify(data),
    });
  }

  async putApi(url: string, data: object) {
    const csrfToken = this.getCSRFToken();

    return await fetch(url, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': csrfToken,
      },
      body: JSON.stringify(data),
    });
  }

  private getCSRFToken() {
    return (
      document
        .querySelector('meta[name="csrf-token"]')
        ?.getAttribute('content') || ''
    );
  }
}
