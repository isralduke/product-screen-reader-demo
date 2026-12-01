module.exports = function (eleventyConfig) {
  eleventyConfig.addWatchTarget("./src/sass/");
  eleventyConfig.addPassthroughCopy({ "./src/images": "images" });

  return {
    dir: {
      input: "src",
      output: "docs",
    },
  };
};
