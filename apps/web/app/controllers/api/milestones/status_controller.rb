class Api::Milestones::StatusController < ApplicationController
  def index
    render json: Milestone.status_options
  end
end
