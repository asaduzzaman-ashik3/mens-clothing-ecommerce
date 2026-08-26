export const bannerService = {
  async getAll() {
    const { default: banners } = await import('@/data/banners.json');
    return banners;
  },
  async getActive() {
    const banners = await this.getAll();
    return banners.filter((b) => b.isActive).sort((a, b) => a.order - b.order);
  },
};
