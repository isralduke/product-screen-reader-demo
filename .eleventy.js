module.exports = function (eleventyConfig) {
  eleventyConfig.addWatchTarget("./src/sass/");
  eleventyConfig.addPassthroughCopy({ "./src/sass": "sass" });
  eleventyConfig.addPassthroughCopy({ "./src/images": "images" });

  return {
    pathPrefix: process.env.ELEVENTY_PATH_PREFIX || "/product-screen-reader-demo/",
    dir: {
      input: "src",
      output: "docs",
    },
  };
};
